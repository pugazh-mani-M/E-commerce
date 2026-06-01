import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiShoppingBag, FiArrowRight, FiTrash2, FiTag } from 'react-icons/fi';
import { useCart } from '../context/CartContext';
import CartItem from '../components/CartItem';
import toast from 'react-hot-toast';

export default function CartPage() {
  const { cart, dispatch, cartTotal, cartCount } = useCart();

  const USD_TO_INR = 83;
  const cartTotalINR = cartTotal * USD_TO_INR;
  const FREE_SHIPPING_THRESHOLD_INR = 4150; // ₹4,150 (~$50)
  const shippingINR = cartTotalINR > FREE_SHIPPING_THRESHOLD_INR ? 0 : 829; // ₹829 (~$9.99)
  const taxINR = cartTotalINR * 0.08;
  const totalINR = cartTotalINR + shippingINR + taxINR;

  const handleCheckout = () => {
    toast.success('Order placed successfully! 🎉', { duration: 3000 });
    dispatch({ type: 'CLEAR_CART' });
  };

  if (cart.length === 0) return (
    <div className="min-h-screen pt-20 bg-gray-50 flex items-center justify-center">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
        className="text-center px-4">
        <div className="w-24 h-24 bg-primary-50 rounded-full flex items-center justify-center mx-auto mb-6">
          <FiShoppingBag size={40} className="text-primary-400" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Your cart is empty</h2>
        <p className="text-gray-500 mb-6">Looks like you haven't added anything yet.</p>
        <Link to="/products" className="btn-primary inline-flex items-center gap-2">
          Start Shopping <FiArrowRight />
        </Link>
      </motion.div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-gray-900">
            Shopping Cart <span className="text-gray-400 font-normal text-lg">({cartCount} items)</span>
          </h1>
          <button onClick={() => dispatch({ type: 'CLEAR_CART' })}
            className="flex items-center gap-1.5 text-sm text-red-500 hover:text-red-600 font-medium transition-colors">
            <FiTrash2 size={14} /> Clear All
          </button>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-3">
            <AnimatePresence>
              {cart.map(item => (
                <motion.div key={item.id}
                  initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20, height: 0 }} transition={{ duration: 0.2 }}>
                  <CartItem item={item} />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-sm p-6 sticky top-24">
              <h2 className="font-bold text-lg text-gray-900 mb-5">Order Summary</h2>

              <div className="space-y-3 text-sm">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal ({cartCount} items)</span>
                  <span className="font-medium text-gray-900">₹{cartTotalINR.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Shipping</span>
                  <span className={`font-medium ${shippingINR === 0 ? 'text-green-600' : 'text-gray-900'}`}>
                    {shippingINR === 0 ? 'FREE' : `₹${shippingINR.toLocaleString('en-IN')}`}
                  </span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Tax (8%)</span>
                  <span className="font-medium text-gray-900">₹{taxINR.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                </div>

                {shippingINR > 0 && (
                  <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 text-xs text-amber-700 flex items-start gap-2">
                    <FiTag size={12} className="mt-0.5 shrink-0" />
                    Add ₹{(FREE_SHIPPING_THRESHOLD_INR - cartTotalINR).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} more for free shipping!
                  </div>
                )}

                <div className="border-t border-gray-100 pt-3 flex justify-between font-bold text-base">
                  <span>Total</span>
                  <span className="text-primary-600">₹{totalINR.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                </div>
              </div>

              <button onClick={handleCheckout}
                className="btn-primary w-full mt-5 flex items-center justify-center gap-2">
                Checkout <FiArrowRight />
              </button>

              <Link to="/products"
                className="block text-center text-sm text-primary-600 hover:text-primary-700 mt-3 font-medium">
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
