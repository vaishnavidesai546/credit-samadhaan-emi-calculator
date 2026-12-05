import React, { useMemo, useState } from "react";

const currency = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

const presets = [
  { name: "Home loan", amount: "3500000", rate: "8.5", tenure: "20", icon: "⌂" },
  { name: "Car loan", amount: "800000", rate: "9.2", tenure: "5", icon: "↗" },
  { name: "Personal loan", amount: "300000", rate: "12", tenure: "3", icon: "◈" },
];

function calculateEmi(principal, annualRate, months) {
  const monthlyRate = annualRate / 1200;
  if (monthlyRate === 0) return principal / months;
  const factor = Math.pow(1 + monthlyRate, months);
  return (principal * monthlyRate * factor) / (factor - 1);
}

export default function App() {
  const [amount, setAmount] = useState("500000");
  const [rate, setRate] = useState("8.5");
  const [tenure, setTenure] = useState("5");
  const [unit, setUnit] = useState("years");
  const [submitted, setSubmitted] = useState(false);

  const principal = Number(amount);
  const annualRate = Number(rate);
  const tenureValue = Number(tenure);
  const months = unit === "years" ? tenureValue * 12 : tenureValue;

  const errors = useMemo(() => {
    const result = {};
    if (!amount.trim() || !Number.isFinite(principal) || principal <= 0 || principal > 1000000000) {
      result.amount = "Enter an amount greater than ₹0 and no more than ₹1,00,00,00,000.";
    }
    if (!rate.trim() || !Number.isFinite(annualRate) || annualRate < 0 || annualRate > 100) {
      result.rate = "Enter an annual interest rate between 0% and 100%.";
    }
    if (!tenure.trim() || !Number.isFinite(tenureValue) || tenureValue <= 0 ||
      (unit === "years" && tenureValue > 50) || (unit === "months" && tenureValue > 600)) {
      result.tenure = unit === "years"
        ? "Enter a tenure between 1 and 50 years."
        : "Enter a tenure between 1 and 600 months.";
    }
    return result;
  }, [amount, rate, tenure, unit, principal, annualRate, tenureValue]);

  const valid = Object.keys(errors).length === 0;
  const emi = valid ? calculateEmi(principal, annualRate, months) : 0;
  const totalPayment = emi * months;
  const totalInterest = totalPayment - principal;
  const principalPercent = valid && totalPayment > 0 ? (principal / totalPayment) * 100 : 0;

  function applyPreset(preset) {
    setAmount(preset.amount);
    setRate(preset.rate);
    setTenure(preset.tenure);
    setUnit("years");
    setSubmitted(true);
  }

  function reset() {
    setAmount("500000");
    setRate("8.5");
    setTenure("5");
    setUnit("years");
    setSubmitted(false);
  }

  const showError = (field) => submitted && errors[field];

  return (
    <main className="app-shell">
      <nav className="topbar">
        <a className="brand" href="/" aria-label="FinCalc home">
          <span className="brand-mark">₹</span><span>fincalc</span>
        </a>
        <span className="topbar-note"><span className="status-dot" /> Smart loan planning</span>
      </nav>

      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow hero-eyebrow">PLAN WITH CONFIDENCE</span>
          <h1>Your loan,<br /><span>made simple.</span></h1>
          <p>Understand your monthly payments, explore loan options, and plan your next move with confidence.</p>
        </div>
        <div className="hero-visual" aria-hidden="true">
          <div className="hero-orbit orbit-one" />
          <div className="hero-orbit orbit-two" />
          <div className="floating-card">
            <span>MONTHLY EMI</span>
            <strong>₹10,257</strong>
            <small>↓ Easy to plan</small>
          </div>
          <span className="hero-spark">✦</span>
        </div>
      </section>

      <section className="preset-section">
        <div className="section-heading">
          <div><span className="eyebrow">QUICK START</span><h2>Choose a loan type</h2></div>
          <p>Or enter your own details below</p>
        </div>
        <div className="preset-grid">
          {presets.map((preset, index) => (
            <button className="preset-card" type="button" key={preset.name} onClick={() => applyPreset(preset)}>
              <span className={`preset-icon preset-icon-${index}`}>{preset.icon}</span>
              <span className="preset-copy">
                <strong>{preset.name}</strong>
                <small>{currency.format(Number(preset.amount))} · {preset.tenure} years</small>
              </span>
              <span className="preset-arrow">↗</span>
            </button>
          ))}
        </div>
      </section>

      <section className="calculator-layout">
        <form className="input-card" onSubmit={(event) => { event.preventDefault(); setSubmitted(true); }} noValidate>
          <div className="card-title-row">
            <div>
              <span className="eyebrow">01 / LOAN DETAILS</span>
              <h2>Customize your loan</h2>
              <p>Adjust the values to see how they affect your EMI.</p>
            </div>
            <span className="title-icon">⌁</span>
          </div>

          <div className="field">
            <div className="field-heading">
              <label htmlFor="amount">Loan amount</label>
              <strong>{amount && Number(amount) > 0 ? currency.format(Number(amount)) : "Enter amount"}</strong>
            </div>
            <div className={`input-control ${showError("amount") ? "input-error" : ""}`}>
              <span className="input-prefix">₹</span>
              <input id="amount" type="number" min="1" max="1000000000" step="1000" inputMode="decimal"
                value={amount} onChange={(e) => { setAmount(e.target.value); setSubmitted(true); }}
                onBlur={() => setSubmitted(true)} placeholder="Enter loan amount" aria-invalid={!!showError("amount")} />
            </div>
            <input className="range-control" type="range" min="50000" max="10000000" step="50000"
              aria-label="Adjust loan amount"
              value={Math.min(10000000, Math.max(50000, Number(amount) || 50000))}
              onChange={(e) => { setAmount(e.target.value); setSubmitted(true); }} />
            <div className="range-labels"><span>₹50K</span><span>₹1 Cr</span></div>
            {showError("amount") && <small className="error-message">{errors.amount}</small>}
          </div>

          <div className="field">
            <div className="field-heading">
              <label htmlFor="rate">Annual interest rate</label>
              <strong>{rate !== "" ? `${rate}% p.a.` : "Enter rate"}</strong>
            </div>
            <div className={`input-control ${showError("rate") ? "input-error" : ""}`}>
              <input id="rate" type="number" min="0" max="100" step="0.01" inputMode="decimal"
                value={rate} onChange={(e) => { setRate(e.target.value); setSubmitted(true); }}
                onBlur={() => setSubmitted(true)} placeholder="Enter interest rate" aria-invalid={!!showError("rate")} />
              <span className="input-suffix">%</span>
            </div>
            <input className="range-control" type="range" min="0" max="20" step="0.1"
              aria-label="Adjust annual interest rate"
              value={Math.min(20, Math.max(0, Number(rate) || 0))}
              onChange={(e) => { setRate(e.target.value); setSubmitted(true); }} />
            <div className="range-labels"><span>0%</span><span>20%</span></div>
            {showError("rate") && <small className="error-message">{errors.rate}</small>}
          </div>

          <div className="field">
            <div className="field-heading">
              <label htmlFor="tenure">Loan tenure</label>
              <strong>{tenure ? `${tenure} ${unit}` : "Enter tenure"}</strong>
            </div>
            <div className={`input-control tenure-control ${showError("tenure") ? "input-error" : ""}`}>
              <input id="tenure" type="number" min="1" max={unit === "years" ? "50" : "600"} step="1"
                inputMode="numeric" value={tenure}
                onChange={(e) => { setTenure(e.target.value); setSubmitted(true); }}
                onBlur={() => setSubmitted(true)} placeholder="Enter tenure" aria-invalid={!!showError("tenure")} />
              <select value={unit} aria-label="Tenure unit" onChange={(e) => { setUnit(e.target.value); setSubmitted(true); }}>
                <option value="years">Years</option>
                <option value="months">Months</option>
              </select>
            </div>
            <input className="range-control" type="range" min="1" max={unit === "years" ? "30" : "360"} step="1"
              aria-label="Adjust loan tenure"
              value={Math.min(unit === "years" ? 30 : 360, Math.max(1, Number(tenure) || 1))}
              onChange={(e) => { setTenure(e.target.value); setSubmitted(true); }} />
            <div className="range-labels"><span>1 {unit === "years" ? "year" : "month"}</span><span>{unit === "years" ? "30 years" : "360 months"}</span></div>
            {showError("tenure") && <small className="error-message">{errors.tenure}</small>}
          </div>

          <div className="form-actions">
            <button className="calculate-button" type="submit">Calculate my EMI <span>→</span></button>
            <button className="reset-button" type="button" onClick={reset}>↺ Reset</button>
          </div>
        </form>

        <aside className="result-card" aria-live="polite">
          <div className="result-header">
            <div><span className="eyebrow result-eyebrow">02 / YOUR ESTIMATE</span><h2>Your monthly EMI</h2></div>
            <span className="result-symbol">₹</span>
          </div>
          {valid ? (
            <>
              <div className="emi-amount">{currency.format(emi)}</div>
              <p className="emi-caption">per month · {months.toLocaleString("en-IN")} instalments</p>
              <div className="result-divider" />
              <div className="summary-row"><span>Principal amount</span><strong>{currency.format(principal)}</strong></div>
              <div className="summary-row"><span>Total interest</span><strong>{currency.format(totalInterest)}</strong></div>
              <div className="summary-row total-row"><span>Total repayment</span><strong>{currency.format(totalPayment)}</strong></div>
              <div className="breakdown-heading"><span>Repayment breakdown</span><span>{principalPercent.toFixed(1)}% principal</span></div>
              <div className="breakdown-bar" role="img" aria-label={`${principalPercent.toFixed(1)} percent principal and ${(100 - principalPercent).toFixed(1)} percent interest`}>
                <span className="principal-bar" style={{ width: `${principalPercent}%` }} />
              </div>
              <div className="legend">
                <span><i className="principal-dot" /> Principal</span>
                <span><i className="interest-dot" /> Interest</span>
              </div>
            </>
          ) : (
            <div className="invalid-result">
              <span>!</span><h3>Let's check those values</h3>
              <p>Enter valid loan details to see your estimated monthly EMI.</p>
            </div>
          )}
          <div className="result-note">
            <span>ⓘ</span>
            <p>This estimate uses the reducing-balance EMI method. Actual lender terms, fees and rounding may change your final EMI.</p>
          </div>
        </aside>
      </section>

      <footer className="footer">
        <span><strong>fincalc</strong> · Making money decisions clearer</span>
        <span>Built with React</span>
      </footer>
    </main>
  );
}
