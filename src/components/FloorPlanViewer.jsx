import { useId, useRef, useState } from 'react';
import { BedDouble, FileImage, Maximize, MinusCircle, PlusCircle } from 'lucide-react';
import PropertyImage from './PropertyImage';

const floorNames = ['First floor', 'Second floor', 'Third floor'];

function FloorArtwork({ drawing, alt, options }) {
  const annotations = options.filter(option => option.preview?.area);
  return <>
    <div className="floor-artwork">
      <PropertyImage source={drawing} alt={alt} />
      {annotations.map(option => {
        const [left, top, width, height] = option.preview.area;
        return <span key={option.name} className="floor-annotation"
          role="img" aria-label={`${option.name} · ${option.preview.label}`}
          style={{ left: `${left}%`, top: `${top}%`, width: `${width}%`, height: `${height}%` }} />;
      })}
    </div>
    {options.filter(option => option.preview && !option.preview.area).map(option => <div className="floor-unplaced-option" key={option.name}>
      <span className="floor-bedroom-sketch" role="img" aria-label="Conceptual bedroom with a bed and closet">
        <BedDouble size={25} aria-hidden="true" />
        <span className="floor-bedroom-closet" aria-hidden="true" />
      </span>
      <div><strong>{option.name} concept</strong><span>Placement pending</span></div>
    </div>)}
  </>;
}

export default function FloorPlanViewer({ home, configuredLayouts }) {
  const previewDialog = useRef(null);
  const previewTitle = useId();
  const availableFloors = [...new Set([
    ...(home.drawings || []).filter(item => item.image).map(item => item.floor),
    ...(configuredLayouts || []).filter(item => item.image).map(item => item.floor),
  ])].sort((a, b) => a - b);
  const [floor, setFloor] = useState(configuredLayouts?.at(-1)?.floor || availableFloors[0] || 1);
  const [zoom, setZoom] = useState(100);
  const [layout, setLayout] = useState('');
  const floorOptions = (home.structuralOptions || []).filter(item => item.floor === floor && (item.image || item.preview));
  const selectedOptions = configuredLayouts === undefined
    ? floorOptions.filter(item => item.name === layout)
    : configuredLayouts.filter(item => item.floor === floor);
  const drawing = selectedOptions.find(item => item.image)?.image || home.drawings?.find(item => item.floor === floor)?.image;
  const hasConceptOverlay = selectedOptions.some(item => item.preview);
  const isIllustrative = home.isPlanConcept || home.hasIllustrativeDrawings;
  const zoomLimit = isIllustrative ? 300 : 200;
  const drawingAlt = `${home.name} floor ${floor} drawing`;

  function selectFloor(level) {
    setFloor(level);
    setLayout('');
    setZoom(100);
  }

  function openPreview() {
    previewDialog.current.showModal();
  }

  return <div className="floor-view">
    {(availableFloors.length > 0 || floorOptions.length > 0) && <div className="floor-toolbar">
      {!!availableFloors.length && <div className="floor-picker" role="group" aria-label="Floor">
        {availableFloors.map(level => <button type="button" key={level}
          aria-pressed={floor === level} onClick={() => selectFloor(level)}>
          {floorNames[level - 1] || `Floor ${level}`}
        </button>)}
      </div>}
      {configuredLayouts === undefined && !!floorOptions.length && <label className="floor-layout-picker">Layout
        <select value={layout} onChange={event => { setLayout(event.target.value); setZoom(100); }}>
          <option value="">Standard layout</option>
          {floorOptions.map(item => <option key={item.name}>{item.name}</option>)}
        </select>
      </label>}
      {drawing && <div className="floor-zoom-controls" role="group" aria-label="Drawing controls">
        <button className="icon-button" type="button" aria-label="Zoom out" disabled={zoom <= 100} onClick={() => setZoom(value => value - 25)}><MinusCircle aria-hidden="true" /></button>
        <button className="icon-button" type="button" aria-label="Reset zoom" onClick={() => setZoom(100)}>{zoom}%</button>
        <button className="icon-button" type="button" aria-label="Zoom in" disabled={zoom >= zoomLimit} onClick={() => setZoom(value => value + 25)}><PlusCircle aria-hidden="true" /></button>
        <button className="icon-button floor-expand" type="button" aria-label="Expand floor plan" onClick={openPreview}><Maximize aria-hidden="true" /></button>
      </div>}
    </div>}
    <div className="floor-canvas" tabIndex={drawing ? 0 : undefined} role={drawing ? 'region' : undefined} aria-label={drawing ? 'Floor plan drawing' : undefined}>
      {drawing ? <div className="floor-drawing-frame" style={{ '--floor-zoom': zoom / 100 }}>
        <FloorArtwork drawing={drawing} alt={drawingAlt} options={selectedOptions} />
      </div> : <div className="floor-empty"><FileImage className="mx-auto mb-3" size={36} aria-hidden="true" />
        <h3>Drawing pending</h3><p>The drawing for floor {floor} has not been uploaded.</p>
      </div>}
    </div>
    {drawing && <>
      <div className="floor-view-footer">
        {(isIllustrative || selectedOptions.length > 0) && <div className="floor-option-notes">
          {hasConceptOverlay && <strong>Concept preview</strong>}
          {selectedOptions.length
            ? selectedOptions.map(option => <p key={option.name}><strong>{option.name}.</strong> {option.description}</p>)
            : <p>Illustrative floor plan. Dimensions are approximate.</p>}
        </div>}
        <button className="floor-full-size text-link" type="button" onClick={openPreview}>Open Full-Size Floor Plan</button>
      </div>
      <dialog ref={previewDialog} className="floor-preview-dialog" aria-labelledby={previewTitle}>
        <div className="floor-preview-header">
          <h3 id={previewTitle}>Floor {floor}{selectedOptions.length > 0 && ` · ${selectedOptions.map(option => option.name).join(' + ')}`}</h3>
          <form method="dialog"><button className="button button-outline" type="submit">Close</button></form>
        </div>
        {hasConceptOverlay && <p className="floor-dialog-note">Concept preview. Highlighted areas are approximate.</p>}
        <FloorArtwork drawing={drawing} alt={drawingAlt} options={selectedOptions} />
      </dialog>
    </>}
  </div>;
}
