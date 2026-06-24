import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { createProperty, updateProperty, fetchPropertyById } from '../../api/property.api';
import InputField from '../../components/ui/InputField';
import ErrorBanner from '../../components/ui/ErrorBanner';
import Spinner from '../../components/ui/Spinner';
import toast from 'react-hot-toast';

const EMPTY_FORM = { title: '', description: '', price: '', city: '', country: '', type: 'Apartment', imageUrls: '' };

const PropertyFormPage = () => {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState('');
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(isEdit);

  useEffect(() => {
    if (!isEdit) return;
    const controller = new AbortController();

    fetchPropertyById(id)
      .then(({ data }) => {
        if (controller.signal.aborted) return;
        setForm({
          title: data.title,
          description: data.description,
          price: String(data.price),
          city: data.city,
          country: data.country,
          type: data.type,
          imageUrls: data.imageUrls?.join(', ') || '',
        });
      })
      .catch((err) => {
        if (err.name !== 'CanceledError') setApiError('Failed to load listing data.');
      })
      .finally(() => {
        if (!controller.signal.aborted) setFetching(false);
      });

    return () => controller.abort();
  }, [id, isEdit]);

  const validate = () => {
    const e = {};
    if (!form.title.trim()) e.title = 'Title is required';
    if (!form.description.trim()) e.description = 'Description is required';
    if (!form.price || isNaN(Number(form.price)) || Number(form.price) < 0) e.price = 'Valid price is required';
    if (!form.city.trim()) e.city = 'City is required';
    if (!form.country.trim()) e.country = 'Country is required';
    return e;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setErrors({});
    setApiError('');
    setLoading(true);

    const payload = {
      ...form,
      price: Number(form.price),
      imageUrls: form.imageUrls ? form.imageUrls.split(',').map((u) => u.trim()).filter(Boolean) : [],
    };

    try {
      if (isEdit) {
        await updateProperty(id, payload);
        toast.success('Listing updated');
      } else {
        await createProperty(payload);
        toast.success('Listing created');
      }
      navigate('/dashboard/listings');
    } catch (err) {
      setApiError(err.response?.data?.message || 'Failed to save listing.');
    } finally {
      setLoading(false);
    }
  };

  const set = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  if (fetching) return <Spinner />;

  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">{isEdit ? 'Edit Listing' : 'New Listing'}</h1>

      {apiError && <div className="mb-4"><ErrorBanner message={apiError} /></div>}

      <form onSubmit={handleSubmit} className="bg-white rounded-xl border border-gray-200 p-6 flex flex-col gap-4 shadow-sm">
        <InputField label="Title" placeholder="Modern 2BR Apartment..." value={form.title} onChange={set('title')} error={errors.title} />
        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium text-gray-700">Description</label>
          <textarea
            rows={4}
            placeholder="Describe the property..."
            value={form.description}
            onChange={set('description')}
            className={`rounded-lg border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500 resize-none ${errors.description ? 'border-red-400 bg-red-50' : 'border-gray-300'}`}
          />
          {errors.description && <span className="text-xs text-red-500">{errors.description}</span>}
        </div>
        <InputField label="Price ($)" type="number" placeholder="1500" value={form.price} onChange={set('price')} error={errors.price} />
        <div className="grid grid-cols-2 gap-4">
          <InputField label="City" placeholder="Lagos" value={form.city} onChange={set('city')} error={errors.city} />
          <InputField label="Country" placeholder="Nigeria" value={form.country} onChange={set('country')} error={errors.country} />
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium text-gray-700">Property Type</label>
          <select
            value={form.type}
            onChange={set('type')}
            className="rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option>Apartment</option>
            <option>House</option>
            <option>Studio</option>
          </select>
        </div>
        <InputField
          label="Image URLs (comma-separated)"
          placeholder="https://..., https://..."
          value={form.imageUrls}
          onChange={set('imageUrls')}
        />
        <div className="flex gap-3 pt-2">
          <button type="submit" disabled={loading} className="btn-primary">
            {loading ? 'Saving...' : isEdit ? 'Save Changes' : 'Create Listing'}
          </button>
          <button type="button" onClick={() => navigate('/dashboard/listings')} className="text-sm text-gray-500 hover:text-gray-700 border border-gray-300 rounded-lg px-4 py-2">
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default PropertyFormPage;
