import { useState } from 'react';
import InputField from './InputField';

const FilterSidebar = ({ onFilter }) => {
  const [city, setCity] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');

  const apply = () => onFilter({ city, minPrice, maxPrice });

  const reset = () => {
    setCity('');
    setMinPrice('');
    setMaxPrice('');
    onFilter({});
  };

  return (
    <aside className="w-full md:w-64 bg-white rounded-xl border border-gray-200 p-5 flex flex-col gap-4 h-fit shadow-sm">
      <h2 className="font-semibold text-gray-700 text-sm uppercase tracking-wide">Filters</h2>
      <InputField
        label="City"
        placeholder="e.g. Lagos"
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />
      <InputField
        label="Min Price ($)"
        type="number"
        placeholder="0"
        value={minPrice}
        onChange={(e) => setMinPrice(e.target.value)}
      />
      <InputField
        label="Max Price ($)"
        type="number"
        placeholder="Any"
        value={maxPrice}
        onChange={(e) => setMaxPrice(e.target.value)}
      />
      <button onClick={apply} className="btn-primary w-full">Apply Filters</button>
      <button onClick={reset} className="text-xs text-gray-400 hover:text-gray-600 underline">Reset</button>
    </aside>
  );
};

export default FilterSidebar;
