import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CardElement, useElements, useStripe } from '@stripe/react-stripe-js';

import api from '../api';
import { useCart } from '../context/CartContext';

const Checkout = () => {
  const stripe = useStripe();
  const elements = useElements();
  const navigate = useNavigate();
  const { items } = useCart();
  const [shipping, setShipping] = useState({
    line1: '',
    city: '',
    postalCode: '',
    country: ''
  });
  const [processing, setProcessing] = useState(false);

  const submitOrder = async (event) => {
    event.preventDefault();
    setProcessing(true);
    try {
      const { data } = await api.post('/orders', { shippingAddress: shipping });
      const result = await stripe.confirmCardPayment(data.clientSecret, {
        payment_method: { card: elements.getElement(CardElement) }
      });

      if (result.error) {
        throw new Error(result.error.message);
      }
      navigate(`/orders/${data.order._id}`);
    } catch (error) {
      console.error(error);
      setProcessing(false);
    }
  };

  if (items.length === 0) {
    return <div className="container page">Add items before checking out.</div>;
  }

  return (
    <section className="container page">
      <h2>Checkout</h2>
      <form className="checkout" onSubmit={submitOrder}>
        <div className="form-grid">
          <input
            type="text"
            placeholder="Address line 1"
            value={shipping.line1}
            onChange={(event) => setShipping({ ...shipping, line1: event.target.value })}
            required
          />
          <input
            type="text"
            placeholder="City"
            value={shipping.city}
            onChange={(event) => setShipping({ ...shipping, city: event.target.value })}
            required
          />
          <input
            type="text"
            placeholder="Postal code"
            value={shipping.postalCode}
            onChange={(event) => setShipping({ ...shipping, postalCode: event.target.value })}
            required
          />
          <input
            type="text"
            placeholder="Country"
            value={shipping.country}
            onChange={(event) => setShipping({ ...shipping, country: event.target.value })}
            required
          />
        </div>
        <div className="card-element">
          <CardElement />
        </div>
        <button type="submit" className="btn btn--primary" disabled={!stripe || processing}>
          Pay now
        </button>
      </form>
    </section>
  );
};

export default Checkout;
