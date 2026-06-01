const CATEGORIES = ['all', "men's clothing", "women's clothing", 'electronics', 'jewelery'];

export default function CategoryFilter({ value, onChange }) {
  return (
    <div className="flex flex-wrap gap-2">
      {CATEGORIES.map(cat => (
        <button key={cat} onClick={() => onChange(cat)}
          className={`px-4 py-1.5 rounded-full text-sm font-medium capitalize transition-all ${
            value === cat
              ? 'bg-primary-600 text-white shadow-md'
              : 'bg-white text-gray-600 border border-gray-200 hover:border-primary-300 hover:text-primary-600'
          }`}>
          {cat === 'all' ? 'All' : cat}
        </button>
      ))}
    </div>
  );
}
