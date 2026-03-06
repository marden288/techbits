import { createContext, useContext, useReducer } from 'react';
import { PRODUCTS, INITIAL_ORDERS, INITIAL_REVIEWS } from '../data/products';

export const AppContext = createContext();

function appReducer(state, action) {
  switch (action.type) {
    case 'SET_PAGE':
      return { ...state, page: action.page, pageData: action.data || null };

    case 'ADD_TO_CART': {
      const existing = state.cart.find(i => i.id === action.product.id);
      const cart = existing
        ? state.cart.map(i => i.id === action.product.id ? { ...i, qty: i.qty + (action.qty || 1) } : i)
        : [...state.cart, { ...action.product, qty: action.qty || 1 }];
      return { ...state, cart };
    }

    case 'REMOVE_FROM_CART':
      return { ...state, cart: state.cart.filter(i => i.id !== action.id) };

    case 'UPDATE_QTY':
      return { ...state, cart: state.cart.map(i => i.id === action.id ? { ...i, qty: Math.max(1, action.qty) } : i) };

    case 'CLEAR_CART':
      return { ...state, cart: [] };

    case 'TOGGLE_DARK':
      return { ...state, darkMode: !state.darkMode };

    case 'LOGIN':
      return { ...state, user: action.user, isAdmin: action.isAdmin || false };

    case 'LOGOUT':
      return { ...state, user: null, isAdmin: false };

    case 'ADD_TOAST':
      return { ...state, toasts: [...state.toasts, { id: Date.now(), ...action.toast }] };

    case 'REMOVE_TOAST':
      return { ...state, toasts: state.toasts.filter(t => t.id !== action.id) };

    case 'ADD_ORDER':
      return { ...state, orders: [action.order, ...state.orders] };

    case 'UPDATE_ORDER_STATUS':
      return { ...state, orders: state.orders.map(o => o.id === action.id ? { ...o, status: action.status } : o) };

    case 'UPDATE_PRODUCT':
      return { ...state, products: state.products.map(p => p.id === action.product.id ? action.product : p) };

    case 'ADD_PRODUCT':
      return { ...state, products: [...state.products, { ...action.product, id: Date.now() }] };

    case 'DELETE_PRODUCT':
      return { ...state, products: state.products.filter(p => p.id !== action.id) };

    case 'ADD_REVIEW': {
      const revs = { ...state.reviews };
      revs[action.productId] = [action.review, ...(revs[action.productId] || [])];
      return { ...state, reviews: revs };
    }

    case 'TOGGLE_WISHLIST': {
      const w = state.wishlist.includes(action.id)
        ? state.wishlist.filter(i => i !== action.id)
        : [...state.wishlist, action.id];
      return { ...state, wishlist: w };
    }

    default:
      return state;
  }
}

const initialState = {
  page: 'home',
  pageData: null,
  cart: [],
  user: null,
  isAdmin: false,
  darkMode: true,
  toasts: [],
  orders: INITIAL_ORDERS,
  products: PRODUCTS,
  reviews: INITIAL_REVIEWS,
  wishlist: [],
};

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState);
  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  return useContext(AppContext);
}