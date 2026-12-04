import { Link } from 'react-router';
import { PageIntro } from '../components/Layout';

export default function NotFoundPage() {
  return <><PageIntro eyebrow="404" title="Page not found" description="The page may have moved. You can keep exploring from the homepage." />
    <section className="section"><div className="container"><Link className="button" to="/">Return Home</Link></div></section>
  </>;
}
