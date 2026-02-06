import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

import api from '../api';
import { useCart } from '../context/CartContext';
import placeholder from '../assets/placeholder.svg';

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const { items, updateCart } = useCart();

  useEffect(() => {
    const fetchProduct = async () => {
      const { data } = await api.get(`/products/${id}`);
      setProduct(data);
    };
    fetchProduct();
  }, [id]);

  if (!product) {
    return <div className="container page">Loading...</div>;
  }

  const addToCart = async () => {
    const existing = items.find((item) => item.product._id === product._id);
    const nextItems = existing
      ? items.map((item) =>
          item.product._id === product._id
            ? { product: item.product._id, quantity: item.quantity + 1 }
            : { product: item.product._id, quantity: item.quantity }
        )
      : [
          ...items.map((item) => ({ product: item.product._id, quantity: item.quantity })),
          { product: product._id, quantity: 1 }
        ];
    await updateCart(nextItems);
  };

  return (
    <section className="container page product-detail">
      <img src={product.imageUrl || placeholder} alt={product.name} />
      <div>
        <p className="text-muted">{product.category}</p>
        <h2>{product.name}</h2>
        <p>{product.description}</p>
        <p className="price">${product.price.toFixed(2)}</p>
        <button type="button" className="btn btn--primary" onClick={addToCart}>
          Add to cart
        </button>
      </div>
    </section>
  );
};

export default ProductDetail;
