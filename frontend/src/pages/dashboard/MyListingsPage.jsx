import { useEffect, useState, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { fetchMyProperties, deleteProperty } from '../../api/property.api';
import Spinner from '../../components/ui/Spinner';
import EmptyState from '../../components/ui/EmptyState';
import ErrorBanner from '../../components/ui/ErrorBanner';
import toast from 'react-hot-toast';

const MyListingsPage = () => {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const abortRef = useRef(null);
  const navigate = useNavigate();

  const load = () => {
    abortRef.current = new AbortController();
    setLoading(true);
    fetchMyProperties()
      .then(({ data }) => setProperties(data))
      .catch((err) => {
        if (err.name !== 'CanceledError') setError(err.response?.data?.message || 'Failed to load listings.');
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
    return () => abortRef.current?.abort();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this listing permanently?')) return;
    try {
      await deleteProperty(id);
      toast.success('Listing deleted');
      setProperties((prev) => prev.filter((p) => p._id !== id));
    } catch (err) {
      toast.error(err.response?.data?.message || 'Delete failed');
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-800">My Listings</h1>
        <Link to="/dashboard/new" className="btn-primary">+ New Listing</Link>
      </div>

      {error && <div className="mb-4"><ErrorBanner message={error} /></div>}
      {loading ? (
        <Spinner />
      ) : properties.length === 0 ? (
        <EmptyState message="You haven't listed any properties yet." />
      ) : (
        <div className="flex flex-col gap-4">
          {properties.map((p) => (
            <div key={p._id} className="flex items-center justify-between bg-white border border-gray-200 rounded-xl p-4 shadow-sm">
              <div className="flex items-center gap-4">
                <img
                  src={p.imageUrls?.[0] || 'https://placehold.co/80x60?text=No+Img'}
                  alt={p.title}
                  className="h-16 w-24 object-cover rounded-lg"
                  onError={(e) => { e.target.src = 'https://placehold.co/80x60?text=No+Img'; }}
                />
                <div>
                  <p className="font-semibold text-gray-800">{p.title}</p>
                  <p className="text-sm text-gray-500">{p.city}, {p.country} &bull; ${p.price.toLocaleString()}</p>
                  <span className="text-xs text-gray-400">{p.type}</span>
                </div>
              </div>
              <div className="flex gap-2">
                <button onClick={() => navigate(`/dashboard/edit/${p._id}`)} className="text-sm border border-gray-300 rounded-lg px-3 py-1.5 hover:bg-gray-50 transition">Edit</button>
                <button onClick={() => handleDelete(p._id)} className="text-sm border border-red-200 text-red-500 rounded-lg px-3 py-1.5 hover:bg-red-50 transition">Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyListingsPage;
