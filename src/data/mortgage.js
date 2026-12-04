export function sampleMortgage(price) {
  return { price, down: 20, unit: 'percent', rate: 6.25, term: 30, taxes: Math.round(price * .012), insurance: 2400, hoa: 125, pmi: 0 };
}

export function estimateMonthly(values) {
  const number = value => Math.max(0, Number(value) || 0);
  const price = number(values.price);
  const down = values.unit === 'percent' ? price * number(values.down) / 100 : number(values.down);
  const principal = Math.max(0, price - down);
  const months = Math.max(1, number(values.term) * 12);
  const rate = number(values.rate) / 1200;
  const principalInterest = rate ? principal * rate / -Math.expm1(-months * Math.log1p(rate)) : principal / months;
  const taxes = number(values.taxes) / 12;
  const insurance = number(values.insurance) / 12;
  const hoa = number(values.hoa);
  const pmi = number(values.pmi);
  return { principalInterest, taxes, insurance, hoa, pmi, total: principalInterest + taxes + insurance + hoa + pmi };
}
