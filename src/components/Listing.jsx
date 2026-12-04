import { useSearchParams } from 'react-router';
import { CardGrid, PageIntro } from './Layout';

export const priceFields = [['minPrice','Minimum price ($)'],['maxPrice','Maximum price ($)']];
const sortFields = [['','Featured'],['price','Price, low to high'],['priceDesc','Price, high to low'],['name','Name']];

function Filter({ field, params, update }) {
  const [key,label,options] = field;
  return <label>{label}
    {options ? <select value={params.get(key) || ''} onChange={event => update(key, event.target.value)}>
      <option value="">Any</option>{options.map(option => {
        const [value,text] = Array.isArray(option) ? option : [option,option];
        return <option key={value} value={value}>{text}</option>;
      })}
    </select> : <input type="number" min="0" value={params.get(key) || ''} placeholder="Any" onChange={event => update(key, event.target.value)} />}
  </label>;
}

export function Listing({ title, description, fields, search, render, noun, extraSort = [], dense = false, scopeTitle, scopeControl, resetParams = {} }) {
  const [params, setParams] = useSearchParams();
  const results = search(params);
  function update(key, value) {
    setParams(previous => {
      const next = new URLSearchParams(previous);
      if (value) next.set(key, value);
      else next.delete(key);
      return next;
    }, { replace: true, preventScrollReset: true });
  }
  const filters = <form onSubmit={event => event.preventDefault()} aria-label={`Filter ${noun[1]}`}>
    {fields.map(field => <Filter key={field[0]} field={field} params={params} update={update} />)}
    <button className="button button-outline" type="button" onClick={() => setParams(resetParams, { replace: true })}>Clear Filters</button>
  </form>;
  return <>
    <PageIntro title={title} description={description} eyebrow="Central Florida" />
    <section className={dense ? 'section floor-plan-listing' : 'section'}><div className="container"><div className="row g-4">
      <aside className="col-lg-3"><details className="filter-sidebar" open><summary>Filters</summary>{filters}</details></aside>
      <div className="col-lg-9">
        <div className="results-header">
          <div className="results-summary">
            {scopeTitle && <h2>{scopeTitle}</h2>}
            <p aria-live="polite">{results.length} {results.length === 1 ? noun[0] : noun[1]}</p>
          </div>
          {scopeControl}
          <label>Sort by<select value={params.get('sort') || ''} onChange={event => update('sort', event.target.value)}>
            {[...sortFields,...extraSort].map(([value,label]) => <option key={value} value={value}>{label}</option>)}
          </select></label>
        </div>
        {results.length ? <CardGrid compact={!dense}>{results.map(render)}</CardGrid> : <div className="empty-state"><h2>No matches found</h2><p>Change your filters to see more results.</p><button className="button" type="button" onClick={() => setParams(resetParams, { replace: true })}>Clear Filters</button></div>}
      </div>
    </div></div></section>
  </>;
}

export const unique = items => [...new Set(items)].sort((a,b) => typeof a === 'number' ? a - b : a.localeCompare(b));
