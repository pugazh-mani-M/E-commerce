import { Link } from 'react-router-dom';
import { FiShoppingCart, FiStar } from 'react-icons/fi';
import { motion } from 'framer-motion';
import { useCart } from '../context/CartContext';
import { formatPrice, truncate } from '../utils/helpers';

export default function ProductCard({ product }) {
  const { dispatch } = useCart();
  const { id, title, price, image, category, rating } = product;

  return (
    <motion.div whileHover={{ y: -4 }} transition={{ duration: 0.2 }} className="card group flex flex-col">
      {/* Image */}
      <Link to={`/products/${id}`} className="relative overflow-hidden bg-gray-50 h-52 flex items-center justify-center p-4">
        <img src={image} alt={title} className="h-44 w-full object-contain group-hover:scale-105 transition-transform duration-300" />
        <span className="absolute top-2 left-2 badge bg-primary-50 text-primary-600 capitalize text-xs">
          {category.split("'")[0]}
        </span>
      </Link>

      {/* Info */}
      <div className="p-4 flex flex-col flex-1">
        <Link to={`/products/${id}`}>
          <h3 className="text-sm font-medium text-gray-800 line-clamp-2 hover:text-primary-600 transition-colors leading-snug">
            {truncate(title, 60)}
          </h3>
        </Link>

        {/* Rating */}
        <div className="flex items-center gap-1 mt-2">
          <FiStar className="text-yellow-400 fill-yellow-400" size={13} />
          <span className="text-xs font-medium text-gray-700">{rating?.rate}</span>
          <span className="text-xs text-gray-400">({rating?.count})</span>
        </div>

        {/* Price + CTA */}
        <div className="flex items-center justify-between mt-auto pt-3">
          <span className="text-lg font-bold text-gray-900">{formatPrice(price)}</span>
          <button
            onClick={() => dispatch({ type: 'ADD_ITEM', payload: product })}
            className="flex items-center gap-1.5 bg-primary-600 hover:bg-primary-700 text-white text-xs font-semibold px-3 py-2 rounded-lg transition-all active:scale-95">
            <FiShoppingCart size={13} />
            Add to Cart
          </button>
        </div>
      </div>
    </motion.div>
  );
}
