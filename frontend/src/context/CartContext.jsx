import { createContext, useContext, useReducer, useEffect } from 'react';
import { cartAPI } from '../utils/api';
import { useAuth } from './AuthContext';

const CartContext = createContext();

const cartReducer = (state, action) => {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    case 'SET_CART':
      return { ...state, items: action.payload, loading: false };
    case 'ADD_ITEM':
      const existingItemIndex = state.items.findIndex(
        item => item.product._id === action.payload.product._id && 
                 item.size === action.payload.size
      );
      
      if (existingItemIndex > -1) {
        const updatedItems = [...state.items];
        updatedItems[existingItemIndex].quantity += action.payload.quantity;
        return { ...state, items: updatedItems };
      } else {
        return { ...state, items: [...state.items, action.payload] };
      }
    case 'UPDATE_ITEM':
      return {
        ...state,
        items: state.items.map(item =>
          item.product._id === action.payload.productId && 
          item.size === action.payload.size
            ? { ...item, quantity: action.payload.quantity }
            : item
        )
      };
    case 'REMOVE_ITEM':
      return {
        ...state,
        items: state.items.filter(
          item => !(item.product._id === action.payload.productId && 
                   item.size === action.payload.size)
        )
      };
    case 'CLEAR_CART':
      return { ...state, items: [] };
    default:
      return state;
  }
};

export const CartProvider = ({ children }) => {
  const [state, dispatch] = useReducer(cartReducer, {
    items: [],
    loading: false
  });

  const { user, isAuthenticated } = useAuth();

  // Load cart data
  useEffect(() => {
    if (isAuthenticated && user) {
      // Load from server
      loadServerCart();
    } else {
      // Load from localStorage
      loadLocalCart();
    }
  }, [isAuthenticated, user]);

  // Save cart to localStorage for guest users
  useEffect(() => {
    if (!isAuthenticated) {
      localStorage.setItem('cart', JSON.stringify(state.items));
    }
  }, [state.items, isAuthenticated]);

  const loadServerCart = async () => {
    dispatch({ type: 'SET_LOADING', payload: true });
    try {
      const response = await cartAPI.getCart();
      dispatch({ type: 'SET_CART', payload: response.data.cart.items || [] });
    } catch (error) {
      console.error('Error loading cart:', error);
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  };

  const loadLocalCart = () => {
    try {
      const savedCart = localStorage.getItem('cart');
      const cartItems = savedCart ? JSON.parse(savedCart) : [];
      dispatch({ type: 'SET_CART', payload: cartItems });
    } catch (error) {
      console.error('Error loading local cart:', error);
      dispatch({ type: 'SET_CART', payload: [] });
    }
  };

  const addToCart = async (product, size, quantity = 1) => {
    try {
      if (isAuthenticated) {
        // Add to server cart
        const response = await cartAPI.addToCart({
          productId: product._id,
          size,
          quantity
        });
        dispatch({ type: 'SET_CART', payload: response.data.cart.items });
      } else {
        // Add to local cart
        dispatch({ 
          type: 'ADD_ITEM', 
          payload: { product, size, quantity } 
        });
      }
      return { success: true };
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to add item to cart';
      return { success: false, message };
    }
  };

  const updateCartItem = async (productId, size, quantity) => {
    try {
      if (isAuthenticated) {
        // Update server cart
        const response = await cartAPI.updateCart({
          productId,
          size,
          quantity
        });
        dispatch({ type: 'SET_CART', payload: response.data.cart.items });
      } else {
        // Update local cart
        dispatch({ 
          type: 'UPDATE_ITEM', 
          payload: { productId, size, quantity } 
        });
      }
      return { success: true };
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to update item';
      return { success: false, message };
    }
  };

  const removeFromCart = async (productId, size) => {
    try {
      if (isAuthenticated) {
        // Remove from server cart
        const response = await cartAPI.removeFromCart({
          productId,
          size
        });
        dispatch({ type: 'SET_CART', payload: response.data.cart.items });
      } else {
        // Remove from local cart
        dispatch({ 
          type: 'REMOVE_ITEM', 
          payload: { productId, size } 
        });
      }
      return { success: true };
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to remove item';
      return { success: false, message };
    }
  };

  const clearCart = () => {
    dispatch({ type: 'CLEAR_CART' });
    localStorage.removeItem('cart');
  };

  const getCartTotal = () => {
    return state.items.reduce((total, item) => {
      return total + (item.product.price * item.quantity);
    }, 0);
  };

  const getCartCount = () => {
    return state.items.reduce((total, item) => total + item.quantity, 0);
  };

  return (
    <CartContext.Provider value={{
      ...state,
      addToCart,
      updateCartItem,
      removeFromCart,
      clearCart,
      getCartTotal,
      getCartCount
    }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};