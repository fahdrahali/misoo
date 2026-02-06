import { Link, useNavigate } from 'react-router-dom';

import { useCart } from '../context/CartContext';

const Cart = () => {
  const { items, updateCart } = useCart();
  const navigate = useNavigate();

  const updateQuantity = async (productId, quantity) => {
    const nextItems = items.map((item) =>
      item.product._id === productId
        ? { product: item.product._id, quantity }
        : { product: item.product._id, quantity: item.quantity }
    );
    await updateCart(nextItems);
  };

  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  return (
    <section className="container page">
      <h2>Your cart</h2>
      {items.length === 0 ? (
        <p>
          Your cart is empty. <Link to="/">Browse products</Link>.
        </p>
      ) : (
        <div className="cart">
          {items.map((item) => (
            <div key={item.product._id} className="cart__item">
              <div>
                <h4>{item.product.name}</h4>
                <p className="text-muted">${item.product.price.toFixed(2)}</p>
              </div>
              <input
                type="number"
                min="1"
                value={item.quantity}
                onChange={(event) => updateQuantity(item.product._id, Number(event.target.value))}
              />
            </div>
          ))}
          <div className="cart__summary">
            <p>Subtotal</p>
            <p className="price">${subtotal.toFixed(2)}</p>
          </div>
          <button type="button" className="btn btn--primary" onClick={() => navigate('/checkout')}>
            Checkout
          </button>
        </div>
      )}
    </section>
  );
};

export default Cart;
