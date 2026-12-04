const buyingSteps = [
  ['Find your community', 'Compare locations, amenities, and starting prices. Take a model home tour to experience the neighborhood in person.'],
  ['Choose a floor plan', 'Walk through available layouts and talk through the rooms, storage, and outdoor spaces you need.'],
  ['Set your budget and personalize', 'Discuss financing with a lender and review the full purchase price before finalizing finishes and structural options.'],
  ['Follow construction and close', 'Review milestones, complete the final walkthrough, and coordinate your closing date.'],
];

export default function Journey() {
  return <ol className="journey-cards" role="list">{buyingSteps.map(([title,copy]) => <li key={title}><div><h3>{title}</h3><p>{copy}</p></div></li>)}</ol>;
}
