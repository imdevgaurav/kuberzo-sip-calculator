export function calculateSIP(
    monthlyInvestment: number,
    annualReturn: number,
    years: number
) {
    const months = years * 12;
    const monthlyRate = annualReturn / 1200;

    const totalInvestment = monthlyInvestment * months;

    const totalValue = monthlyRate === 0
        ? totalInvestment
        : monthlyInvestment *
          ((Math.pow(1 + monthlyRate, months) - 1)
          / monthlyRate) * (1 + monthlyRate);

    const estimatedReturns = totalValue - totalInvestment;

    return {
        totalInvestment,
        estimatedReturns,
        totalValue
    };
}