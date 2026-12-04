import { useState } from 'react';
import { Dumbbell, Footprints, House, Minus, PawPrint, Plus, Trees, Umbrella, Waves } from 'lucide-react';
import PropertyImage from './PropertyImage';

const amenityIcons = { dog: PawPrint, fitness: Dumbbell, house: House, park: Trees, pool: Umbrella, trail: Footprints, water: Waves };

const amenityPatterns = [
  [/dog/i, PawPrint], [/pool|cabana/i, Umbrella], [/trail|path/i, Footprints],
  [/pond|lake|splash/i, Waves], [/fitness|sports/i, Dumbbell], [/clubhouse/i, House],
];
const treePositions = [
  [4, 16, 1.1], [7, 9, .7], [12, 13, .55], [34, 8, .75], [38, 6, .48],
  [93, 25, 1], [96, 35, .58], [94, 48, .7], [95, 63, .95], [92, 89, 1.1],
  [5, 47, 1], [3, 59, .58], [6, 79, .9], [9, 93, .54], [85, 93, .5],
];

export function CommunityAmenities({ amenities }) {
  return <div id="amenities" className="community-site-amenities">
    <h2>Community amenities</h2>
    {amenities.length ? <ul className="community-amenities-list">{amenities.map(name => {
      const Icon = amenityPatterns.find(([pattern]) => pattern.test(name))?.[1] || Trees;
      return <li key={name}><Icon size={26} aria-hidden="true" /><span>{name}</span></li>;
    })}</ul> : <p>No amenities are listed.</p>}
  </div>;
}

const statuses = { available: 'For sale', reserved: 'Reserved', sold: 'Sold' };

function MapLots({ lots, side, active, filter, onSelect }) {
  return <ul className={`site-map-parcels site-map-parcels-${side}`} aria-label={`${side} homesites`}>
    {lots.map(lot => <li key={lot.number}>
      <button type="button" className="site-map-parcel" data-status={lot.status}
        aria-label={`Lot ${lot.number}, ${statuses[lot.status]}`}
        aria-pressed={active === lot.number} disabled={filter !== 'all' && filter !== lot.status}
        onClick={() => onSelect(lot.number)}>
        <span className="site-map-pin">{lot.number}</span>
      </button>
    </li>)}
  </ul>;
}

function ConceptMap({ plan, inventory }) {
  const { street, amenities, northLots, southLots } = plan;
  const lots = [...northLots, ...southLots];
  const [filter, setFilter] = useState('all');
  const [selected, setSelected] = useState(inventory[0]?.lot ? String(inventory[0].lot) : lots[0]?.number);
  const [zoom, setZoom] = useState(100);
  const visible = lots.filter(lot => filter === 'all' || filter === lot.status);
  const active = visible.find(lot => lot.number === selected) || visible[0];
  const listing = inventory.find(item => String(item.lot) === active?.number);

  return <figure className="concept-site-plan">
    <div className="site-map-toolbar">
      <div className="site-map-filter" role="group" aria-label="Filter homesites by status">
        <button type="button" aria-pressed={filter === 'all'} onClick={() => setFilter('all')}>All lots <strong>{lots.length}</strong></button>
        {Object.entries(statuses).map(([status, label]) => <button type="button" key={status} data-status={status}
          aria-pressed={filter === status} onClick={() => setFilter(status)}>
          <span className="site-map-dot" aria-hidden="true" />{label} <strong>{lots.filter(lot => lot.status === status).length}</strong>
        </button>)}
      </div>

    </div>
    <div className="site-map-viewer">
      <div className="site-map-stage">
        <div className="site-map-zoom" role="group" aria-label="Map zoom">
          <button type="button" aria-label="Zoom out" disabled={zoom <= 100} onClick={() => setZoom(value => value - 25)}><Minus size={18} aria-hidden="true" /></button>
          <button type="button" aria-label="Reset map zoom" onClick={() => setZoom(100)}>{zoom}%</button>
          <button type="button" aria-label="Zoom in" disabled={zoom >= 175} onClick={() => setZoom(value => value + 25)}><Plus size={18} aria-hidden="true" /></button>
        </div>
        <div className="site-map-scroll" role="region" aria-label="Illustrated community map" tabIndex="0">
          <div className="site-map-art" style={{ '--map-zoom': zoom / 100 }}>
            <div className="site-map-landscape" aria-hidden="true">
              {treePositions.map(([x, y, scale]) => <span key={x + '-' + y} className="site-map-tree" style={{ left: `${x}%`, top: `${y}%`, '--tree-size': scale }} />)}
            </div>
            <span className="site-map-north" aria-label="North is up">↑ N</span>
            <div className="site-map-entry" aria-hidden="true" />
            <div className="site-map-loop" aria-hidden="true" />
            <div className="site-map-road-name">{street}</div>
            {amenities.map(([slot, label, kind]) => {
              const Icon = amenityIcons[kind];
              return <div key={slot} className="site-map-amenity" data-slot={slot} data-kind={kind}>
                <Icon size={16} aria-hidden="true" /><span>{label}</span>
              </div>;
            })}
            <MapLots lots={northLots} side="north" active={active?.number} filter={filter} onSelect={setSelected} />
            <MapLots lots={southLots} side="south" active={active?.number} filter={filter} onSelect={setSelected} />
          </div>
        </div>
      </div>
      <aside className="site-map-sidebar" aria-label="Homesite details">
        <div className="site-map-details" aria-live="polite">
          <h3>{active ? `Homesite ${active.number}` : 'No homesites'}</h3>
          {active && <p><span className="site-map-status" data-status={active.status}>{statuses[active.status]}</span></p>}
          {listing?.address && <p>{listing.address.street}<br />{listing.address.city}, {listing.address.state}</p>}
          {listing && <a className="button site-map-listing" href={`#inventory-${listing.id}`}>View Quick Move-In Listing</a>}
        </div>
        {visible.length > 1 && <h4 className="site-map-list-heading">{filter === 'available' ? 'Other available homesites' : 'Other homesites'}</h4>}
        <ul className="site-map-list" aria-label="Other homesites">
          {visible.filter(lot => lot.number !== active?.number).map(lot => <li key={lot.number}>
            <button type="button" data-status={lot.status} aria-pressed={active?.number === lot.number} onClick={() => setSelected(lot.number)}>
              <span className="site-map-pin">{lot.number}</span> <span>Lot {lot.number}<small>{statuses[lot.status]}</small></span>
            </button>
          </li>)}
        </ul>
      </aside>
    </div>
    <figcaption className="image-caption">Fictional site plan. Lot positions and availability are for demonstration.</figcaption>
  </figure>;
}

export default function CommunitySitePlan({ community, inventory }) {
  if (community.sitePlan) {
    return <PropertyImage source={community.sitePlan} alt={`${community.name} site plan`} />;
  }
  if (!community.conceptSitePlan) return <p>The community site plan has not been uploaded.</p>;
  return <ConceptMap key={community.slug} plan={community.conceptSitePlan} inventory={inventory} />;
}
