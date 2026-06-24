import { useState, useEffect, useRef } from 'react';
import { fetchProperties } from '../api/property.api';
import PropertyCard from '../components/ui/PropertyCard';
import FilterSidebar from '../components/ui/FilterSidebar';
import Spinner from '../components/ui/Spinner';
import EmptyState from '../components/ui/EmptyState';
import ErrorBanner from '../components/ui/ErrorBanner';

const PublicFeedPage = () => {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filters, setFilters] = useState({});
  const abortRef = useRef(null);

  const loadProperties = async (params) => {
    if (abortRef.current) abortRef.current.abort();
    abortRef.current = new AbortController();

    setLoading(true);
    setError('');
    try {
      const { data } = await fetchProperties(params);
      setProperties(data);
    } catch (err) {
      if (err.name !== 'CanceledError') {
        setError(err.response?.data?.message || 'Failed to load properties.');
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProperties(filters);
    return () => abortRef.current?.abort();
  }, [filters]);

  const handleFilter = (newFilters) => setFilters(newFilters);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Browse Properties</h1>
        <p className="text-gray-500 mt-1">Find your next home or investment</p>
      </div>

      <div className="flex flex-col md:flex-row gap-6">
        <FilterSidebar onFilter={handleFilter} />

        <main className="flex-1">
          {error && <div className="mb-4"><ErrorBanner message={error} /></div>}
          {loading ? (
            <Spinner size="lg" />
          ) : properties.length === 0 ? (
            <EmptyState message="No properties match your search." />
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {properties.map((p) => <PropertyCard key={p._id} property={p} />)}
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default PublicFeedPage;
