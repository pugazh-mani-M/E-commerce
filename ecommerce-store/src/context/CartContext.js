import { createContext, useContext, useReducer, useEffect, useCallback } from 'react';
import toast from 'react-hot-toast';

const CartContext = createContext();

const cartReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_ITEM': {
      const exists = state.find(i => i.id === action.payload.id);
      if (exists) {
        return state.map(i => i.id === action.payload.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...state, { ...action.payload, quantity: 1 }];
    }
    case 'REMOVE_ITEM':
      return state.filter(i => i.id !== action.payload);
    case 'UPDATE_QTY':
      if (action.payload.qty < 1) return state.filter(i => i.id !== action.payload.id);
      return state.map(i => i.id === action.payload.id ? { ...i, quantity: action.payload.qty } : i);
    case 'CLEAR_CART':
      return [];
    default:
      return state;
  }
};

const STORAGE_KEY = 'ec_cart';

export const CartProvider = ({ children }) => {
  const [cart, dispatch] = useReducer(
    cartReducer,
    [],
    () => {
      try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || []; }
      catch { return []; }
    }
  );

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
  }, [cart]);

  const cartCount = cart.reduce((sum, i) => sum + i.quantity, 0);
  const cartTotal = cart.reduce((sum, i) => sum + i.price * i.quantity, 0);

  // Wrap dispatch to fire toasts as side effects (not inside the reducer)
  const dispatchWithToast = useCallback((action) => {
    if (action.type === 'ADD_ITEM') {
      const exists = cart.find(i => i.id === action.payload.id);
      toast.success(exists ? 'Quantity updated!' : 'Added to cart!');
    } else if (action.type === 'REMOVE_ITEM') {
      toast.success('Item removed from cart');
    }
    dispatch(action);
  }, [cart]);

  return (
    <CartContext.Provider value={{ cart, dispatch: dispatchWithToast, cartCount, cartTotal }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
};
