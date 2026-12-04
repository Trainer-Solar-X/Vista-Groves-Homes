import { useId, useState } from 'react';
import { estimateMonthly, sampleMortgage } from '../data/mortgage';

const dollars = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });
const fieldGroups = [
  ['Loan details', [
    ['price', 'Purchase price', '$'], ['down', 'Down payment'],
    ['rate', 'Annual interest rate', '%'], ['term', 'Loan term', 'years'],
  ]],
  ['Property costs', [
    ['taxes', 'Annual property taxes', '$'], ['insurance', 'Annual homeowners insurance', '$'],
    ['hoa', 'Monthly HOA fees', '$'], ['pmi', 'Monthly mortgage insurance', '$'],
  ]],
];
const breakdown = [['principalInterest','Principal and interest'],['taxes','Property taxes'],['insurance','Homeowners insurance'],['hoa','HOA fees'],['pmi','Mortgage insurance']];

export default function MortgageCalculator({ price = 450000 }) {
  const fieldId = useId();
  const [values, setValues] = useState(() => sampleMortgage(price));
  const result = estimateMonthly(values);
  const change = (key, value) => setValues(current => ({ ...current, [key]: value }));

  function changeUnit(unit) {
    setValues(current => {
      if (unit === current.unit) return current;
      const price = Number(current.price);
      const amount = Number(current.down);
      const down = unit === 'dollars' ? amount * price / 100 : price ? amount / price * 100 : 0;
      return { ...current, unit, down: Number(down.toFixed(2)) };
    });
  }

  return <section aria-label="Mortgage calculator" className="mortgage-calculator">
    <h2>Mortgage calculator</h2>
    <div className="mortgage-layout">
      <div className="mortgage-controls">
        {fieldGroups.map(([title, fields]) => <fieldset className="mortgage-fieldset" key={title}>
          <legend>{title}</legend>
          <div className="form-grid mortgage-fields">
            {fields.map(([key, label, unit]) => {
              const isDown = key === 'down';
              const inputUnit = isDown ? (values.unit === 'percent' ? '%' : '$') : unit;
              return <div className="mortgage-field" key={key}>
                <label htmlFor={`${fieldId}-${key}`}>{label}<span className="visually-hidden"> ({inputUnit})</span></label>
                <div className="mortgage-input">
                  {inputUnit === '$' && <span aria-hidden="true">$</span>}
                  <input id={`${fieldId}-${key}`} type="number" min={key === 'term' ? 1 : 0} step={key === 'term' ? 1 : '.01'}
                    max={isDown ? (values.unit === 'percent' ? 100 : values.price) : undefined}
                    value={values[key]} onChange={event => change(key, event.target.value)} />
                  {isDown ? <div className="mortgage-unit-toggle" role="group" aria-label="Down payment unit">
                    <button type="button" aria-label="Percent" aria-pressed={values.unit === 'percent'} onClick={() => changeUnit('percent')}>%</button>
                    <button type="button" aria-label="Dollars" aria-pressed={values.unit === 'dollars'} onClick={() => changeUnit('dollars')}>$</button>
                  </div> : inputUnit !== '$' && <span aria-hidden="true">{inputUnit}</span>}
                </div>
              </div>;
            })}
          </div>
        </fieldset>)}
      </div>
      <div className="mortgage-summary">
        <p className="mortgage-summary-label">Estimated monthly payment</p>
        <div className="mortgage-total"><h3 aria-live="polite">{dollars.format(result.total)}</h3><span>/ mo</span></div>
        <dl className="breakdown">{breakdown.map(([key, label]) => <div key={key}><dt>{label}</dt><dd>{dollars.format(result[key])}</dd></div>)}</dl>
      </div>
    </div>
    <p className="mortgage-disclaimer">Illustrative estimates only. This calculator does not constitute a financing offer.</p>
  </section>;
}
