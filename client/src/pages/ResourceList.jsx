import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { request } from '../api.js';
import ResourceCard from '../components/ResourceCard.jsx';
import SearchFilter from '../components/SearchFilter.jsx';

export default function ResourceList() {
  const [params, setParams] = useSearchParams();
  const category = params.get('category') || '';
  const [search, setSearch] = useState('');
  const [resources, setResources] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  function changeCategory(value) {
    setParams(value ? { category: value } : {});
  }

  // Re-fetch whenever the search text or category changes (short delay while typing)
  useEffect(() => {
    const timer = setTimeout(async () => {
      setLoading(true);
      setError('');
      try {
        const query = new URLSearchParams();
        if (search.trim()) query.set('search', search.trim());
        if (category) query.set('category', category);
        setResources(await request(`/resources?${query}`));
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }, 250);
    return () => clearTimeout(timer);
  }, [search, category]);

  return (
    <div className="container section">
      <h1 className="page-title">{category || 'All resources'}</h1>
      <SearchFilter search={search} category={category} onSearch={setSearch} onCategory={changeCategory} />

      {error && <p className="alert" role="alert">{error}</p>}
      {loading && <p className="muted">Loading resources&hellip;</p>}
      {!loading && !error && resources.length === 0 && (
        <p className="muted">No resources match your search. Try a shorter title or choose All categories.</p>
      )}
      <div className="grid cards">
        {resources.map((r) => (
          <ResourceCard key={r._id} resource={r} />
        ))}
      </div>
    </div>
  );
}
