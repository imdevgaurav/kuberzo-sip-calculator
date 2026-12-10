"use client";

import { useState } from "react";
import { calculateSIP } from "../lib/sip";

export default function Home() {

  const [monthlyInvestment, setMonthlyInvestment] = useState("5000");
  const [annualReturn, setAnnualReturn] = useState("12");
  const [years, setYears] = useState("10");

  const amount = Number(monthlyInvestment);
  const rate = Number(annualReturn);
  const period = Number(years);

  const isValid =
    monthlyInvestment !== "" &&
    annualReturn !== "" &&
    years !== "" &&
    amount >= 500 &&
    amount <= 100000 &&
    rate >= 0 &&
    rate <= 30 &&
    period >= 1 &&
    period <= 40 &&
    Number.isInteger(period);

  const result = isValid
    ? calculateSIP(amount, rate, period)
    : null;

  const investmentPercentage = result
    ? (result.totalInvestment / result.totalValue) * 100
    : 0;

  const formatCurrency = (value: number) => {
    return value.toLocaleString("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0
    });
  };

  return (
    <main>
      <header className="brand-header">
        <a
          href="https://kuberzo.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="brand-link"
        >
          Kuberzo
        </a>

        <a
          href="https://kuberzo.com/tools"
          target="_blank"
          rel="noopener noreferrer"
          className="tools-link"
        >
          Investment Tools ↗
        </a>
      </header>

      <h1>SIP Calculator</h1>

      <div className="subtitle">
        Plan your investments and estimate your future wealth.
      </div>

      <div className="calculator-grid">

        <div className="input-section">

          <label htmlFor="investment">
            Monthly Investment (₹)
          </label>

          <input
            id="investment"
            type="number"
            min={500}
            max={100000}
            value={monthlyInvestment}
            onChange={(e) =>
              setMonthlyInvestment(e.target.value)
            }
          />

          <input
            type="range"
            aria-label="Monthly investment slider"
            min={500}
            max={100000}
            step={100}
            value={amount}
            onChange={(e) =>
              setMonthlyInvestment(e.target.value)
            }
          />

          <label htmlFor="return">
            Expected Annual Return (%)
          </label>

          <input
            id="return"
            type="number"
            min={0}
            max={30}
            step={0.5}
            value={annualReturn}
            onChange={(e) =>
              setAnnualReturn(e.target.value)
            }
          />

          <input
            type="range"
            aria-label="Annual return slider"
            min={0}
            max={30}
            step={0.5}
            value={rate}
            onChange={(e) =>
              setAnnualReturn(e.target.value)
            }
          />

          <label htmlFor="years">
            Investment Period (Years)
          </label>

          <input
            id="years"
            type="number"
            min={1}
            max={40}
            value={years}
            onChange={(e) =>
              setYears(e.target.value)
            }
          />

          <input
            type="range"
            aria-label="Investment period slider"
            min={1}
            max={40}
            value={period}
            onChange={(e) =>
              setYears(e.target.value)
            }
          />
        </div>

        <div className="result-section" aria-live="polite">

          {result ? (
            <>
              <div className="chart-container">

                <div
                  className="donut-chart"
                  role="img"
                  aria-label={`Invested capital: ${investmentPercentage.toFixed(1)} percent`}
                  style={{
                    background: `conic-gradient(
                                            #b8d5cb 0% ${investmentPercentage}%,
                                            #146b55 ${investmentPercentage}% 100%
                                        )`
                  }}
                >
                  <div className="chart-center">
                    <span>Estimated Value</span>
                    <strong>
                      {formatCurrency(result.totalValue)}
                    </strong>
                  </div>
                </div>

                <div className="chart-legend">
                  <span>
                    <i className="invested-dot"></i>
                    Investment
                  </span>

                  <span>
                    <i className="returns-dot"></i>
                    Returns
                  </span>
                </div>
              </div>

              <section className="results">
                <p>
                  <span>Total Investment</span>
                  <strong>
                    {formatCurrency(result.totalInvestment)}
                  </strong>
                </p>

                <p>
                  <span>Estimated Returns</span>
                  <strong>
                    {formatCurrency(result.estimatedReturns)}
                  </strong>
                </p>

                <p>
                  <span>Total Estimated Value</span>
                  <strong>
                    {formatCurrency(result.totalValue)}
                  </strong>
                </p>
              </section>
            </>
          ) : (
            <div role="alert" className="error">
              Enter an investment of ₹500–₹1,00,000,
              a return of 0–30%, and a period
              of 1–40 whole years.
            </div>
          )}
        </div>
      </div>

      <footer className="disclaimer">
        Returns are illustrative and not guaranteed.
        Mutual fund investments are subject to market risks.
      </footer>
      <section className="investment-cta">
        <h2>Interested in Investing?</h2>

        <p>
          Explore mutual funds and SIP investment
          opportunities with Kuberzo.
        </p>

        <a
          href="https://kuberzo.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="cta-button"
        >
          Connect with Kuberzo ↗
        </a>
      </section>
      <div className="education-section">

        <section className="info-card">
          <h2>About SIP Calculator</h2>
          <p>
            A Systematic Investment Plan (SIP) allows you
            to invest a fixed amount regularly in mutual
            funds. This calculator helps you estimate
            the potential growth of your investments
            over time based on your monthly contribution,
            expected return and investment duration.
          </p>
        </section>

        <section className="info-card">
          <h2>How Does a SIP Calculator Work?</h2>
          <p>
            The calculator uses monthly compounding to
            estimate the future value of your investments.
            It automatically calculates your invested
            amount, estimated returns and total
            investment value.
          </p>

          <div className="formula-box">
            FV = P × [(1 + r)ⁿ − 1] / r × (1 + r)
          </div>

          <div className="formula-details">
            <p><strong>FV:</strong> Future investment value</p>
            <p><strong>P:</strong> Monthly investment</p>
            <p><strong>r:</strong> Monthly return rate</p>
            <p><strong>n:</strong> Number of months</p>
          </div>

          <p>
            This formula assumes investments are made
            at the beginning of each month. At zero
            return, the value is simply P × n.
          </p>
        </section>

        <section className="info-card">
          <h2>Benefits of Investing Through SIP</h2>

          <div className="benefits-grid">

            <article className="benefit-card">
              <span className="benefit-icon">📈</span>
              <h3>Power of Compounding</h3>
              <p>
                Potential returns can generate further
                returns over time.
              </p>
            </article>

            <article className="benefit-card">
              <span className="benefit-icon">📅</span>
              <h3>Financial Discipline</h3>
              <p>
                Regular contributions help build
                consistent investment habits.
              </p>
            </article>

            <article className="benefit-card">
              <span className="benefit-icon">⚖️</span>
              <h3>Rupee Cost Averaging</h3>
              <p>
                Invest regularly across different market
                conditions without timing the market.
              </p>
            </article>

          </div>
        </section>
        <section className="info-card">
          <h2>Why Use Kuberzo's SIP Calculator?</h2>

          <div className="benefits-grid">

            <article className="benefit-card">
              <h3>Instant Calculations</h3>
              <p>
                View estimated investment growth in real time
                as you adjust your inputs.
              </p>
            </article>

            <article className="benefit-card">
              <h3>Financial Planning</h3>
              <p>
                Compare different investment scenarios
                and plan your long-term financial goals.
              </p>
            </article>

            <article className="benefit-card">
              <h3>Easy to Use</h3>
              <p>
                A simple, responsive interface that works
                across mobile, tablet and desktop devices.
              </p>
            </article>

          </div>
        </section>

        <section className="info-card">
          <h2>How to Use the SIP Calculator</h2>

          <div className="steps-grid">

            <article className="step-card">
              <span className="step-number">1</span>
              <h3>Enter Monthly Investment</h3>
              <p>Choose the amount you wish to invest every month.</p>
            </article>

            <article className="step-card">
              <span className="step-number">2</span>
              <h3>Set Expected Return</h3>
              <p>Enter your expected annual rate of return.</p>
            </article>

            <article className="step-card">
              <span className="step-number">3</span>
              <h3>Choose Investment Period</h3>
              <p>Select how many years you plan to invest.</p>
            </article>

            <article className="step-card">
              <span className="step-number">4</span>
              <h3>Review Your Results</h3>
              <p>Explore your estimated returns and total investment value.</p>
                        </article>
          </div>
        </section>

        <section className="info-card">
          <h2>Explore Other Investment Tools</h2>

              <div className="tools-grid">

                <a
                  href="https://kuberzo.com/step-up-sip"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tool-card"
                >
                  <span className="tool-icon">📈</span>
                  <h3>Step-Up SIP Calculator</h3>
                  <p>Plan investments that grow with your income.</p>
                  <span className="tool-link">Explore Tool ↗</span>
                </a>

                <a
                  href="https://kuberzo.com/swp-calculator"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tool-card"
                >
                  <span className="tool-icon">💳</span>
                  <h3>SWP Calculator</h3>
                  <p>Plan regular withdrawals from your investments.</p>
                  <span className="tool-link">Explore Tool ↗</span>
                </a>

                <a
                  href="https://kuberzo.com/lumpsum-calculator"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tool-card"
                >
                  <span className="tool-icon">💰</span>
                  <h3>Lumpsum Calculator</h3>
                  <p>Estimate the growth of a one-time investment.</p>
                  <span className="tool-link">Explore Tool ↗</span>
                </a>

                        </div>
        </section>
      </div>
    </main>
  );
}