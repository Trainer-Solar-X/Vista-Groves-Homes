import { Link } from 'react-router';
import HomeCard from '../components/HomeCard';
import { CardGrid, PageIntro } from '../components/Layout';
import { useFavorites } from '../context/FavoritesContext';
import { useCatalog } from '../data/Catalog';

export default function FavoritesPage() {
  const { favoriteIds } = useFavorites();
  const { homes } = useCatalog();
  const favorites = homes.filter(home => favoriteIds.includes(home.id));
  return <><PageIntro title="Favorite homes" description="Your saved floor plans are stored in this browser." />
    <section className="section"><div className="container">
      {favorites.length ? <CardGrid>{favorites.map(home => <HomeCard key={home.id} home={home} />)}</CardGrid> :
        <div className="empty-state"><h2>No favorites yet</h2><p>Select the heart on any floor plan to save it here.</p><Link className="button" to="/homes">Browse Floor Plans</Link></div>}
    </div></section>
  </>;
}
