import { useEffect, useState, useRef } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { fetchPropertyById, deleteProperty } from '../api/property.api';
import { useAuth } from '../context/AuthContext';
import Spinner from '../components/ui/Spinner';
import ErrorBanner from '../components/ui/ErrorBanner';
import toast from 'react-hot-toast';

const TYPE_COLORS = {
  Apartment: 'bg-blue-100 text-blue-700',
  House: 'bg-green-100 text-green-700',
  Studio: 'bg-purple-100 text-purple-700',
};

const PropertyDetailPage = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const abortRef = useRef(null);

  useEffect(() => {
    abortRef.current = new AbortController();
    setLoading(true);
    fetchPropertyById(id)
      .then(({ data }) => setProperty(data))
      .catch((err) => {
        if (err.name !== 'CanceledError') {
          setError(err.response?.data?.message || 'Failed to load property.');
        }
      })
      .finally(() => setLoading(false));

    return () => abortRef.current?.abort();
  }, [id]);

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this listing?')) return;
    try {
      await deleteProperty(id);
      toast.success('Listing deleted');
      navigate('/dashboard/listings');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to delete listing');
    }
  };

  if (loading) return <div className="max-w-4xl mx-auto px-4 py-12"><Spinner size="lg" /></div>;
  if (error) return <div className="max-w-4xl mx-auto px-4 py-12"><ErrorBanner message={error} /></div>;
  if (!property) return null;

  const isOwner = user && property.author?._id === user.id;

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <Link to="/" className="text-sm text-blue-600 hover:underline mb-4 inline-block">&larr; Back to listings</Link>

      <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm">
        {property.imageUrls?.length > 0 && (
          <img
            src={property.imageUrls[0]}
            alt={property.title}
            className="w-full h-72 object-cover"
            onError={(e) => { e.target.src = 'https://placehold.co/800x400?text=No+Image'; }}
          />
        )}

        <div className="p-6 flex flex-col gap-4">
          <div className="flex items-start justify-between gap-4">
            <div>
              <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${TYPE_COLORS[property.type] || ''}`}>
                {property.type}
              </span>
              <h1 className="text-2xl font-bold text-gray-800 mt-2">{property.title}</h1>
              <p className="text-gray-500 text-sm">{property.city}, {property.country}</p>
            </div>
            <span className="text-2xl font-bold text-blue-600 whitespace-nowrap">
              ${property.price.toLocaleString()}
            </span>
          </div>

          <p className="text-gray-600 leading-relaxed">{property.description}</p>

          {property.author && (
            <p className="text-xs text-gray-400">Listed by <span className="font-medium text-gray-600">{property.author.username}</span></p>
          )}

          {isOwner && (
            <div className="flex gap-3 pt-2 border-t border-gray-100">
              <Link to={`/dashboard/edit/${id}`} className="btn-primary text-sm">Edit Listing</Link>
              <button onClick={handleDelete} className="text-sm text-red-500 border border-red-200 rounded-lg px-4 py-2 hover:bg-red-50 transition">
                Delete
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PropertyDetailPage;
