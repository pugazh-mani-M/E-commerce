import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowRight } from 'react-icons/fi';
import HeroSection from '../components/HeroSection';
import ProductCard from '../components/ProductCard';
import Skeleton from '../components/Skeleton';
import { useFetch } from '../hooks/useFetch';
import { api } from '../services/api';

const CATEGORIES = [
  { name: "Electronics", emoji: "⚡", color: "from-blue-500 to-cyan-400", cat: "electronics" },
  { name: "Men's Fashion", emoji: "👔", color: "from-gray-700 to-gray-500", cat: "men's clothing" },
  { name: "Women's Fashion", emoji: "👗", color: "from-pink-500 to-rose-400", cat: "women's clothing" },
  { name: "Jewelery", emoji: "💎", color: "from-yellow-500 to-amber-400", cat: "jewelery" },
];

const container = { hidden: {}, show: { transition: { staggerChildren: 0.08 } } };
const item = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } };

export default function HomePage() {
  const { data: products, loading, error } = useFetch(api.getProducts);
  const featured = products?.filter(p => p.rating.rate >= 4.5).slice(0, 8) || [];

  return (
    <div>
      <HeroSection />

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Shop by Category</h2>
            <p className="text-gray-500 text-sm mt-1">Find exactly what you're looking for</p>
          </div>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {CATEGORIES.map(({ name, emoji, color, cat }) => (
            <Link key={cat} to={`/products?category=${encodeURIComponent(cat)}`}
              className={`relative overflow-hidden rounded-2xl bg-gradient-to-br ${color} p-6 text-white group hover:shadow-xl transition-all duration-300 hover:-translate-y-1`}>
              <div className="text-4xl mb-3">{emoji}</div>
              <div className="font-semibold text-sm">{name}</div>
              <FiArrowRight className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity" />
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Featured Products</h2>
            <p className="text-gray-500 text-sm mt-1">Top-rated picks just for you</p>
          </div>
          <Link to="/products" className="flex items-center gap-1 text-primary-600 font-medium text-sm hover:gap-2 transition-all">
            View All <FiArrowRight size={14} />
          </Link>
        </div>

        {error && (
          <div className="text-center py-12 text-red-500">
            <p className="font-medium">Failed to load products</p>
            <p className="text-sm mt-1">{error}</p>
          </div>
        )}

        <motion.div variants={container} initial="hidden" animate="show"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {loading
            ? <Skeleton count={8} />
            : featured.map(p => (
              <motion.div key={p.id} variants={item}>
                <ProductCard product={p} />
              </motion.div>
            ))
          }
        </motion.div>
      </section>

      {/* CTA Banner */}
      <section className="bg-gradient-to-r from-primary-600 to-primary-800 py-16">
        <div className="max-w-4xl mx-auto px-4 text-center text-white">
          <h2 className="text-3xl font-bold mb-3">Ready to Start Shopping?</h2>
          <p className="text-primary-200 mb-6">Explore thousands of products with free shipping on orders over ₹4,150</p>
          <Link to="/products" className="inline-flex items-center gap-2 bg-white text-primary-700 font-semibold px-8 py-3 rounded-xl hover:bg-primary-50 transition-colors shadow-lg">
            Browse All Products <FiArrowRight />
          </Link>
        </div>
      </section>
    </div>
  );
}
