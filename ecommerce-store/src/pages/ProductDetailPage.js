import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiStar, FiShoppingCart, FiArrowLeft, FiHeart, FiShare2, FiCheck } from 'react-icons/fi';
import { useCart } from '../context/CartContext';
import { useFetch } from '../hooks/useFetch';
import { api } from '../services/api';
import { formatPrice } from '../utils/helpers';
import QuantitySelector from '../components/QuantitySelector';
import ProductCard from '../components/ProductCard';

export default function ProductDetailPage() {
  const { id } = useParams();
  const { dispatch } = useCart();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  const { data: product, loading, error } = useFetch(() => api.getProduct(id), [id]);
  const { data: allProducts } = useFetch(api.getProducts);

  const related = allProducts?.filter(p => p.category === product?.category && p.id !== product?.id).slice(0, 4) || [];

  const handleAddToCart = () => {
    for (let i = 0; i < qty; i++) {
      dispatch({ type: 'ADD_ITEM', payload: product });
    }
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  if (loading) return (
    <div className="min-h-screen pt-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-2 gap-10 animate-pulse">
          <div className="bg-gray-200 rounded-2xl h-96" />
          <div className="space-y-4">
            <div className="h-4 bg-gray-200 rounded w-1/4" />
            <div className="h-8 bg-gray-200 rounded w-3/4" />
            <div className="h-6 bg-gray-200 rounded w-1/4" />
            <div className="h-24 bg-gray-200 rounded" />
          </div>
        </div>
      </div>
    </div>
  );

  if (error || !product) return (
    <div className="min-h-screen pt-20 flex items-center justify-center">
      <div className="text-center">
        <div className="text-5xl mb-4">😕</div>
        <h2 className="font-bold text-xl text-gray-800">Product not found</h2>
        <Link to="/products" className="btn-primary mt-4 inline-block">Back to Products</Link>
      </div>
    </div>
  );

  const { title, price, description, category, image, rating } = product;
  const stars = Math.round(rating.rate);

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <Link to="/products" className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-primary-600 mb-6 transition-colors">
          <FiArrowLeft size={14} /> Back to Products
        </Link>

        <div className="grid lg:grid-cols-2 gap-10 mb-16">
          {/* Image */}
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
            className="bg-white rounded-2xl p-8 shadow-sm flex items-center justify-center min-h-80">
            <img src={image} alt={title} className="max-h-80 max-w-full object-contain" />
          </motion.div>

          {/* Details */}
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-5">
            <span className="badge bg-primary-50 text-primary-600 capitalize">{category}</span>
            <h1 className="text-2xl font-bold text-gray-900 leading-tight">{title}</h1>

            {/* Rating */}
            <div className="flex items-center gap-3">
              <div className="flex">
                {Array.from({ length: 5 }).map((_, i) => (
                  <FiStar key={i} size={16}
                    className={i < stars ? 'text-yellow-400 fill-yellow-400' : 'text-gray-200 fill-gray-200'} />
                ))}
              </div>
              <span className="text-sm font-medium text-gray-700">{rating.rate}</span>
              <span className="text-sm text-gray-400">({rating.count} reviews)</span>
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-3">
              <span className="text-3xl font-extrabold text-gray-900">{formatPrice(price)}</span>
              <span className="text-sm text-green-600 font-medium bg-green-50 px-2 py-0.5 rounded-full">In Stock</span>
            </div>

            <p className="text-gray-600 leading-relaxed text-sm">{description}</p>

            {/* Quantity + Add to Cart */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <QuantitySelector
                quantity={qty}
                onIncrease={() => setQty(q => q + 1)}
                onDecrease={() => setQty(q => Math.max(1, q - 1))}
              />
              <button onClick={handleAddToCart}
                className={`flex-1 flex items-center justify-center gap-2 py-3 px-6 rounded-xl font-semibold transition-all active:scale-95 ${
                  added ? 'bg-green-500 text-white' : 'bg-primary-600 hover:bg-primary-700 text-white'
                }`}>
                {added ? <><FiCheck /> Added!</> : <><FiShoppingCart /> Add to Cart</>}
              </button>
              <button className="p-3 rounded-xl border border-gray-200 hover:border-red-300 hover:text-red-500 transition-colors">
                <FiHeart size={18} />
              </button>
              <button className="p-3 rounded-xl border border-gray-200 hover:border-primary-300 hover:text-primary-500 transition-colors">
                <FiShare2 size={18} />
              </button>
            </div>

            {/* Subtotal */}
            {qty > 1 && (
              <div className="bg-primary-50 rounded-xl p-3 text-sm">
                <span className="text-gray-600">Subtotal for {qty} items: </span>
                <span className="font-bold text-primary-700">{formatPrice(price * qty)}</span>
              </div>
            )}
          </motion.div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-6">Related Products</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {related.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
