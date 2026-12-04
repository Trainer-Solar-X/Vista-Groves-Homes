import { useState } from 'react';
import { useSearchParams } from 'react-router';
import { PageIntro } from '../components/Layout';
import PropertyImage from '../components/PropertyImage';
import FloorPlanViewer from '../components/FloorPlanViewer';
import { useCatalog } from '../data/Catalog';
import { formatPrice } from '../data/builderData';
import { designGroups, priceDesign } from '../data/design';

const exteriorKeys = ['elevation', 'palette'];
const interiorKeys = ['kitchen', 'cabinet', 'counter', 'floors'];

function DesignOptions({ groups, update, children }) {
  return <div className="design-option-grid">
    {groups.map(({ key, label, options, value }) => <label key={key}>
      {label}
      <select value={value} onChange={event => update(key, Number(event.target.value))}>
        {options.map((item, index) => <option key={item.name} value={index}>
          {item.name}{item.price ? ` (+${formatPrice(item.price)})` : ''}
        </option>)}
      </select>
    </label>)}
    {children}
  </div>;
}

function OptionSection({ title, groups, update, children }) {
  if (!groups.length) return null;
  return <section className="design-option-section">
    <h2>{title}</h2>
    <DesignOptions groups={groups} update={update}>{children}</DesignOptions>
  </section>;
}

function FinishPreviews({ groups }) {
  const previews = groups.filter(group => group.selected.image);
  if (!previews.length) return null;
  return <div className="design-finish-previews" aria-label="Selected material and layout previews">
    {previews.map(({ key, selected }) => <figure key={key} className={key === 'kitchen' ? 'design-preview-wide' : undefined}>
      <PropertyImage source={selected.image} alt={selected.name} />
      <figcaption>{selected.name}{key === 'kitchen' && ' · Interior concept'}</figcaption>
    </figure>)}
  </div>;
}

function Configurator({ home, homes, selectModel }) {
  const [configuration, setConfiguration] = useState({ model: home.slug, selections: {} });
  const selections = configuration.model === home.slug ? configuration.selections : {};
  const groups = designGroups(home);
  const { total, options } = priceDesign(home.price, groups, selections);
  const resolved = groups.map((group, index) => ({ ...group, value: selections[group.key] ?? 0, selected: options[index] }));
  const [elevation, palette] = options;
  const exterior = resolved.filter(group => exteriorKeys.includes(group.key));
  const interior = resolved.filter(group => interiorKeys.includes(group.key));
  const layout = resolved.filter(group => !exteriorKeys.includes(group.key) && !interiorKeys.includes(group.key));

  const chosenLayouts = layout.filter(group => group.value > 0);
  const illustratedLayouts = chosenLayouts.map(group => group.selected).filter(option => option.floor && (option.image || option.preview));
  const pendingLayouts = chosenLayouts.filter(({ selected }) => !illustratedLayouts.includes(selected));

  function update(key, value) {
    setConfiguration(current => ({
      model: home.slug,
      selections: { ...(current.model === home.slug ? current.selections : {}), [key]: value },
    }));
  }

  return <div className="design-layout">
    <div className="design-options-column">
      <div className="design-controls">
        <label className="design-model-picker">
          <span>Home model</span>
          <select value={home.slug} onChange={event => {
            selectModel(event.target.value);
            setConfiguration({ model: event.target.value, selections: {} });
          }}>
            {homes.map(item => <option key={item.id} value={item.slug}>{item.name}</option>)}
          </select>
        </label>
        <OptionSection title="Exterior" groups={exterior} update={update}>
          <div className="design-palette swatches" aria-label={`${palette.name} color swatches`} role="img">
            {palette.colors.map(color => <span key={color} style={{ backgroundColor: color }} />)}
          </div>
        </OptionSection>
        <OptionSection title="Interior" groups={interior} update={update}>
          <FinishPreviews groups={[...interior.slice(1), ...interior.slice(0, 1)]} />
        </OptionSection>
        <OptionSection title="Layout" groups={layout} update={update} />
      </div>
      <section className="design-floor-preview" aria-labelledby="design-floor-heading">
        <h2 id="design-floor-heading">Floor plan preview</h2>
        <p className="design-floor-status" aria-live="polite">
          Showing: <strong>{illustratedLayouts.map(option => option.name).join(' + ') || 'Standard layout'}</strong>
          {pendingLayouts.length > 0 && <> · Drawing pending for {pendingLayouts.map(({ selected }) => selected.name).join(', ')}.</>}
        </p>
        <FloorPlanViewer key={`${home.slug}:${illustratedLayouts.map(option => option.name).join(':')}`} home={home} configuredLayouts={illustratedLayouts} />
      </section>
    </div>
    <section className="design-summary" aria-label="Home preview and price">
      <h2>{home.name}</h2>
      <figure className="design-exterior-preview">
        <PropertyImage source={elevation.image || home.image} alt={`${home.name} exterior reference`} />
        <figcaption>{elevation.name} · {palette.name} palette</figcaption>
      </figure>
      <p className="design-palette-note">Palette colors are shown in the swatches.</p>
      <div className="design-price" aria-live="polite">
        <span>Estimated purchase price</span><strong>{formatPrice(total)}</strong>
      </div>
      <details className="design-price-breakdown">
        <summary>View price breakdown</summary>
        <dl className="breakdown">
          <div><dt>Base home price</dt><dd>{formatPrice(home.price)}</dd></div>
          {resolved.map(({ key, selected }) => <div key={key}><dt>{selected.name}</dt><dd>{selected.price ? formatPrice(selected.price) : 'Included'}</dd></div>)}
        </dl>
      </details>
      <p className="design-disclaimer">Illustrative options and pricing for demonstration.</p>
    </section>
  </div>;
}

export default function DesignPage() {
  const { homes } = useCatalog();
  const [params, setParams] = useSearchParams();
  const home = homes.find(item => item.slug === params.get('model')) || homes[0];

  return <div className="design-page">
    <PageIntro title="Design your home" description="Explore finishes and structural options and see how each selection changes your estimated price." />
    <section className="design-workspace"><div className="container">
      {home ? <Configurator home={home} homes={homes} selectModel={model => setParams({ model }, { replace: true })} /> : <p>No home models are available.</p>}
    </div></section>
  </div>;
}
