# Kuberzo SIP Calculator

A modern, responsive Systematic Investment Plan (SIP) calculator that helps users estimate the future value of their monthly investments through real-time calculations and interactive financial visualization.

Developed as part of the Kuberzo Web Development Internship assignment.

## Live Demo

[Launch SIP Calculator](https://kuberzo-sip-calculator-self.vercel.app)

## Key Features

- **Real-Time Calculations:** Results update instantly as investment parameters change.
- **Interactive Inputs:** Numerical input fields synchronized with range sliders.
- **Investment Visualization:** Dynamic donut chart displaying invested capital and estimated returns.
- **Input Validation:** Prevents invalid investment parameters and displays appropriate error messages.
- **Responsive Design:** Adaptive layouts for mobile, tablet and desktop devices.
- **Financial Education:** Explains SIP calculations, compounding, investment benefits and usage.
- **Investment Tools:** Navigation to additional investment calculators.

## Technology Stack

| Technology | Purpose |
|---|---|
| Next.js | Application framework |
| React | Component-based UI and state management |
| TypeScript | Type-safe application development |
| CSS3 | Styling, responsive layouts and visualization |
| Git & GitHub | Version control |
| Vercel | Hosting and continuous deployment |

## Calculation Logic

The application uses the future value formula for recurring investments made at the beginning of each month.

**FV = P × [(1 + r)ⁿ − 1] / r × (1 + r)**

Where:

- **FV:** Future investment value
- **P:** Monthly investment amount
- **r:** Monthly return rate (annual percentage rate divided by 1200)
- **n:** Total investment duration in months

Total investment is calculated by multiplying the monthly contribution by the number of months. Estimated returns are calculated by subtracting the invested amount from the future value.

For a zero-percent return rate, the future value equals the total invested amount.

## Input Parameters

| Parameter | Minimum | Maximum |
|---|---:|---:|
| Monthly Investment | ₹500 | ₹1,00,000 |
| Annual Return | 0% | 30% |
| Investment Period | 1 year | 40 years |

## Project Structure

```text
kuberzo-sip-calculator/
├── app/
│   ├── page.tsx
│   ├── layout.tsx
│   └── globals.css
├── lib/
│   └── sip.ts
├── public/
├── package.json
├── next.config.ts
├── tsconfig.json
└── README.md
```

The financial calculation logic is separated from the user interface, improving code readability and maintainability.

## Getting Started

### Prerequisites

- Node.js
- npm
- Git

### Installation

Clone the repository:

```bash
git clone https://github.com/imdevgaurav/kuberzo-sip-calculator.git
```

Navigate to the project directory:

```bash
cd kuberzo-sip-calculator
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open `http://localhost:3000` in your browser.

### Production Build

```bash
npm run build
npm run start
```

## Deployment

The application is deployed on Vercel with GitHub integration, enabling automatic deployments when changes are pushed to the main branch.

## Disclaimer

This application is intended for educational and investment estimation purposes only. Calculated returns are illustrative and do not guarantee actual investment performance. Mutual fund investments are subject to market risks.

## Author

**Gaurav Sharma**

Aspiring Software Developer | JavaScript | Java | Python | Backend Development

- [GitHub](https://github.com/imdevgaurav)
- [LinkedIn](https://www.linkedin.com/in/gaurav--ai/)
- [Email](mailto:gaurav.sharma.dev9@gmail.com)