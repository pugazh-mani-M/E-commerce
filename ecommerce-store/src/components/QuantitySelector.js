import { FiMinus, FiPlus } from 'react-icons/fi';

export default function QuantitySelector({ quantity, onIncrease, onDecrease, min = 1 }) {
  return (
    <div className="flex items-center gap-1 bg-gray-100 rounded-xl p-1">
      <button onClick={onDecrease} disabled={quantity <= min}
        className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-white transition-colors disabled:opacity-40 disabled:cursor-not-allowed">
        <FiMinus size={14} />
      </button>
      <span className="w-8 text-center font-semibold text-sm">{quantity}</span>
      <button onClick={onIncrease}
        className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-white transition-colors">
        <FiPlus size={14} />
      </button>
    </div>
  );
}
