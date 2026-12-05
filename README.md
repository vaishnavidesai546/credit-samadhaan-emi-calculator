# FinCalc — Loan EMI Calculator

A responsive and user-friendly loan EMI calculator built using React, Vite, JavaScript, and CSS. It helps users estimate their monthly EMI, total interest payable, and total loan repayment based on the loan amount, annual interest rate, and tenure.
## Features
- Home, car and personal loan quick-start presets
- Editable loan amount, annual interest rate and tenure
- Range sliders synchronized with manual inputs
- Tenure selection in years or months
- EMI, total interest and total repayment calculations
- Principal-versus-interest breakdown
- Validation and reset functionality
- Responsive desktop and mobile layout
- Supports 0% annual interest

## Run locally
Requirements: Node.js 18+ and npm.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually http://localhost:5173).

## Production build
```bash
npm run build
npm run preview
```

## EMI formula
For a reducing-balance loan:

`EMI = P × r × (1 + r)^n / ((1 + r)^n − 1)`

- P: principal loan amount
- r: monthly interest rate (annual percentage rate / 1200)
- n: number of monthly instalments

For 0% interest, EMI = P / n.

## Validation
- Loan amount: greater than 0 and up to ₹1,00,00,00,000
- Annual interest rate: 0% to 100%
- Tenure: 1–50 years or 1–600 months

## Assumptions
The calculator uses the reducing-balance method. Results are estimates and exclude processing fees, insurance, taxes and lender-specific charges. Displayed currency is rounded to the nearest rupee.
