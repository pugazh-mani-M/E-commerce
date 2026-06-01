import { Link } from 'react-router-dom';
import { FiTrash2 } from 'react-icons/fi';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../utils/helpers';
import QuantitySelector from './QuantitySelector';

export default function CartItem({ item }) {
  const { dispatch } = useCart();
  const { id, title, price, image, quantity } = item;

  return (
    <div className="flex gap-4 p-4 bg-white rounded-2xl shadow-sm">
      <Link to={`/products/${id}`} className="shrink-0">
        <img src={image} alt={title} className="w-20 h-20 object-contain bg-gray-50 rounded-xl p-1" />
      </Link>

      <div className="flex-1 min-w-0">
        <Link to={`/products/${id}`} className="text-sm font-medium text-gray-800 hover:text-primary-600 line-clamp-2 leading-snug">
          {title}
        </Link>
        <div className="text-lg font-bold text-gray-900 mt-1">{formatPrice(price)}</div>

        <div className="flex items-center justify-between mt-2">
          <QuantitySelector
            quantity={quantity}
            onIncrease={() => dispatch({ type: 'UPDATE_QTY', payload: { id, qty: quantity + 1 } })}
            onDecrease={() => dispatch({ type: 'UPDATE_QTY', payload: { id, qty: quantity - 1 } })}
          />
          <div className="flex items-center gap-3">
            <span className="text-sm font-semibold text-primary-600">{formatPrice(price * quantity)}</span>
            <button onClick={() => dispatch({ type: 'REMOVE_ITEM', payload: id })}
              className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors">
              <FiTrash2 size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
