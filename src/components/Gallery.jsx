import { useState } from 'react';
import { PropertyFigure } from './PropertyImage';

export default function Gallery({ images, label, eager = false }) {
  const [active, setActive] = useState(0);
  const index = active < images.length ? active : 0;
  if (!images.length) return <p>Gallery images have not been uploaded.</p>;
  return <div>
    <PropertyFigure className="gallery-figure mb-0" source={images[index]} alt={`${label} — view ${index + 1}`} eager={eager} />
    {images.length > 1 && <div className="gallery-nav" role="group" aria-label={`${label} image selection`}>
      {images.map((image, i) => <button key={image?._key || i} aria-pressed={index === i} type="button" onClick={() => setActive(i)}>{image?.label || `View ${i + 1}`}</button>)}
    </div>}
  </div>;
}
