import { useSearchParams } from 'react-router';
import InquiryForm from '../components/InquiryForm';
import SalesOffice from '../components/SalesOffice';
import { PageIntro } from '../components/Layout';
import { useCatalog } from '../data/Catalog';

export default function ScheduleTourPage() {
  const [params] = useSearchParams();
  const community = params.get('community');
  const { homes } = useCatalog();
  const model = homes.find(home => home.slug === params.get('model'));
  return <><PageIntro title="Schedule a tour" eyebrow="Visit a model home" description="Choose a community and a date for a sample model home tour." />
    <section className="section"><div className="container form-layout"><div><h2>{model ? `Tour ${model.name}` : 'Picture your life here.'}</h2><p>A model home visit is a chance to compare room sizes, explore finish options, and ask what’s included in your preferred plan.</p><SalesOffice /></div><InquiryForm key={params.toString()} tour community={community} model={model?.name} /></div></section>
  </>;
}
