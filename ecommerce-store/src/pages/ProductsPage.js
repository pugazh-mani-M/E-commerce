import { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiPackage } from 'react-icons/fi';
import ProductCard from '../components/ProductCard';
import SearchBar from '../components/SearchBar';
import CategoryFilter from '../components/CategoryFilter';
import SortDropdown from '../components/SortDropdown';
import Skeleton from '../components/Skeleton';
import { useFetch } from '../hooks/useFetch';
import { api } from '../services/api';
import { sortProducts, filterProducts } from '../utils/helpers';

const container = { hidden: {}, show: { transition: { staggerChildren: 0.05 } } };
const item = { hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0 } };

export default function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [category, setCategory] = useState(searchParams.get('category') || 'all');
  const [sortBy, setSortBy] = useState('default');

  const { data: products, loading, error } = useFetch(api.getProducts);

  // Sync URL params
  useEffect(() => {
    const params = {};
    if (search) params.search = search;
    if (category && category !== 'all') params.category = category;
    setSearchParams(params, { replace: true });
  }, [search, category, setSearchParams]);

  // Sync from URL on mount
  useEffect(() => {
    const s = searchParams.get('search');
    const c = searchParams.get('category');
    if (s) setSearch(s);
    if (c) setCategory(c);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const filtered = useMemo(() => {
    if (!products) return [];
    return sortProducts(filterProducts(products, { category, search }), sortBy);
  }, [products, category, search, sortBy]);

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900">All Products</h1>
          <p className="text-gray-500 text-sm mt-1">
            {loading ? 'Loading...' : `${filtered.length} products found`}
          </p>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-2xl p-4 shadow-sm mb-6 space-y-4">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="flex-1">
              <SearchBar value={search} onChange={setSearch} />
            </div>
            <div className="sm:w-48">
              <SortDropdown value={sortBy} onChange={setSortBy} />
            </div>
          </div>
          <CategoryFilter value={category} onChange={setCategory} />
        </div>

        {/* Error */}
        {error && (
          <div className="text-center py-16">
            <div className="text-5xl mb-4">😕</div>
            <h3 className="font-semibold text-gray-800">Failed to load products</h3>
            <p className="text-gray-500 text-sm mt-1">{error}</p>
          </div>
        )}

        {/* Empty state */}
        {!loading && !error && filtered.length === 0 && (
          <div className="text-center py-16">
            <FiPackage size={48} className="mx-auto text-gray-300 mb-4" />
            <h3 className="font-semibold text-gray-800">No products found</h3>
            <p className="text-gray-500 text-sm mt-1">Try adjusting your search or filters</p>
            <button onClick={() => { setSearch(''); setCategory('all'); }}
              className="btn-primary mt-4 text-sm">Clear Filters</button>
          </div>
        )}

        {/* Grid */}
        <motion.div variants={container} initial="hidden" animate="show"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {loading
            ? <Skeleton count={12} />
            : filtered.map(p => (
              <motion.div key={p.id} variants={item}>
                <ProductCard product={p} />
              </motion.div>
            ))
          }
        </motion.div>
      </div>
    </div>
  );
}
