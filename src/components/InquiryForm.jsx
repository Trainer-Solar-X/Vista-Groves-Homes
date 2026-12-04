import { useState } from 'react';
import { useCatalog } from '../data/Catalog';

export default function InquiryForm({ community, model, tour = false }) {
  const { communities } = useCatalog();
  const [submitted, setSubmitted] = useState(false);
  const today = new Date();
  const earliest = [today.getFullYear(), String(today.getMonth() + 1).padStart(2, '0'), String(today.getDate()).padStart(2, '0')].join('-');
  if (submitted) return <div className="panel" role="status"><h3>Demo complete</h3><p>Your entries stayed on this page and have been cleared.</p><button className="button" type="button" onClick={() => setSubmitted(false)}>Try Another Request</button></div>;
  return <form className="panel form-grid" aria-label={tour ? 'Demo tour request' : 'Demo information request'} onSubmit={event => { event.preventDefault(); setSubmitted(true); }}>
    <p className="full-width mb-0"><strong>Demonstration form.</strong> Use sample information. Entries are neither sent nor saved.</p>
    <label>Full name<input required autoComplete="off" /></label>
    <label>Email<input type="email" required autoComplete="off" /></label>
    <label>Phone<input type="tel" autoComplete="off" /></label>
    <label>Community<select required={tour} defaultValue={communities.some(item => item.slug === community) ? community : ''}>
      <option value="">{tour ? 'Select a community' : 'Any community'}</option>
      {communities.map(item => <option key={item.id} value={item.slug}>{item.name}</option>)}
    </select></label>
    {tour && <label className="full-width">Preferred date<input type="date" required min={earliest} /></label>}
    <label className="full-width">Message<textarea rows="4" defaultValue={model ? `I’d like to learn more about ${model}.` : undefined} /></label>
    <button className="button full-width" type="submit">{tour ? 'Preview Tour Request' : 'Preview Information Request'}</button>
  </form>;
}
