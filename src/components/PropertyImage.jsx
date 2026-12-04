import { useState } from 'react';
import { imageUrl } from '../data/sanity';

export default function PropertyImage({ source, alt, eager = false, sizes = '(min-width: 992px) 40vw, 100vw', style, ...props }) {
  const url = imageUrl(source, 1200);
  const [failed, setFailed] = useState();
  const responsive = source?.asset && url && failed !== url;
  const trim = url && failed !== url ? source?.trim : undefined;
  return <img {...props} style={trim ? { ...style, '--image-title-trim': trim } : style} data-title-trim={trim ? '' : undefined} src={url && failed !== url ? url : source?.fallback || '/images/hero.svg'}
    srcSet={responsive ? [480, 800, 1200, 1800].map(width => `${imageUrl(source, width)} ${width}w`).join(', ') : undefined}
    sizes={responsive ? sizes : undefined} alt={source?.alt || alt} loading={eager ? 'eager' : 'lazy'}
    fetchPriority={eager ? 'high' : undefined} decoding="async" onError={() => setFailed(url)} />;
}

export function PropertyFigure({ source, alt, className, ...imageProps }) {
  return <figure className={className}>
    <PropertyImage source={source} alt={alt} {...imageProps} />
    {source?.caption && <figcaption className="image-caption">{source.caption}</figcaption>}
  </figure>;
}
