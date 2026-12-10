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
        amount <= 1000000 &&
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
                <strong>Kuberzo</strong>
                <span>Investment Tools</span>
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
                        max={1000000}
                        value={monthlyInvestment}
                        onChange={(e) =>
                            setMonthlyInvestment(e.target.value)
                        }
                    />

                    <input
                        type="range"
                        aria-label="Monthly investment slider"
                        min={500}
                        max={1000000}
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
                            Enter an investment of ₹500–₹10,00,000,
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
        </main>
    );
}