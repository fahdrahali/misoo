import { createContext, useContext, useEffect, useMemo, useState } from 'react';

import api from '../api';

const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
  const [items, setItems] = useState([]);

  const loadCart = async () => {
    const { data } = await api.get('/cart');
    setItems(data.items || []);
  };

  const updateCart = async (nextItems) => {
    const { data } = await api.post('/cart', { items: nextItems });
    setItems(data.items || []);
  };

  useEffect(() => {
    loadCart().catch(() => {
      setItems([]);
    });
  }, []);

  const value = useMemo(() => ({ items, loadCart, updateCart }), [items]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export const useCart = () => useContext(CartContext);
