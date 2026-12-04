import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router';

const sections = [
  ['Overview', 'overview'], ['Floor Plans', 'floor-plans'], ['Available Homes', 'available-homes'],
  ['Site Plan', 'site-plan'], ['Amenities', 'amenities'],
];

export default function CommunitySectionNav({ communitySlug }) {
  const nav = useRef(null);
  const tabs = useRef(null);
  const [active, setActive] = useState('overview');

  useEffect(() => {
    const targets = sections.map(([, id]) => document.getElementById(id));
    let frame;
    function update() {
      const edge = nav.current.getBoundingClientRect().bottom + 12;
      const hash = window.location.hash.slice(1);
      let current = 'overview';
      let latestTop = -Infinity;
      for (const target of targets) {
        if (!target) continue;
        const top = target.getBoundingClientRect().top;
        if (top > edge) continue;
        if (top > latestTop + 1 || (Math.abs(top - latestTop) <= 1 && target.id === hash)) {
          current = target.id;
          latestTop = top;
        }
      }
      setActive(current);
    }
    function scheduleUpdate() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    }
    scheduleUpdate();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate);
    window.addEventListener('hashchange', scheduleUpdate);
    const observer = new ResizeObserver(scheduleUpdate);
    observer.observe(document.body);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      window.removeEventListener('hashchange', scheduleUpdate);
    };
  }, [communitySlug]);

  useEffect(() => {
    const container = tabs.current;
    const current = container.querySelector('[aria-current="location"]');
    if (!current) return;
    const frame = container.getBoundingClientRect();
    const link = current.getBoundingClientRect();
    if (link.left < frame.left || link.right > frame.right) {
      container.scrollLeft += link.left - frame.left - 16;
    }
  }, [active]);

  return <nav className="section-nav" aria-label="Community sections" ref={nav}>
    <div className="container" ref={tabs}>
      {sections.map(([label,id]) => <Link key={id} to={`#${id}`} aria-current={active === id ? 'location' : undefined} onClick={() => setActive(id)}>{label}</Link>)}
    </div>
  </nav>;
}
