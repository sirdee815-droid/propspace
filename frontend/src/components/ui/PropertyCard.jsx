import { Link } from 'react-router-dom';

const TYPE_COLORS = {
  Apartment: 'bg-blue-100 text-blue-700',
  House: 'bg-green-100 text-green-700',
  Studio: 'bg-purple-100 text-purple-700',
};

const PropertyCard = ({ property }) => {
  const { _id, title, price, city, country, type, imageUrls } = property;
  const img = imageUrls?.[0] || 'https://placehold.co/400x240?text=No+Image';

  return (
    <Link
      to={`/properties/${_id}`}
      className="group flex flex-col rounded-xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-md transition bg-white"
    >
      <img
        src={img}
        alt={title}
        className="h-48 w-full object-cover group-hover:scale-105 transition-transform duration-300"
        onError={(e) => { e.target.src = 'https://placehold.co/400x240?text=No+Image'; }}
      />
      <div className="p-4 flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${TYPE_COLORS[type] || 'bg-gray-100 text-gray-600'}`}>
            {type}
          </span>
          <span className="text-blue-600 font-bold text-sm">${price.toLocaleString()}</span>
        </div>
        <h3 className="font-semibold text-gray-800 truncate">{title}</h3>
        <p className="text-xs text-gray-500">{city}, {country}</p>
      </div>
    </Link>
  );
};

export default PropertyCard;
