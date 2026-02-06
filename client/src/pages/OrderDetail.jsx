import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

import api from '../api';

const OrderDetail = () => {
  const { id } = useParams();
  const [order, setOrder] = useState(null);

  useEffect(() => {
    const fetchOrder = async () => {
      const { data } = await api.get(`/orders/${id}`);
      setOrder(data);
    };
    fetchOrder();
  }, [id]);

  if (!order) {
    return <div className="container page">Loading...</div>;
  }

  return (
    <section className="container page">
      <h2>Order confirmation</h2>
      <p className="text-muted">Order #{order._id.slice(-6)}</p>
      <div className="list">
        {order.items.map((item) => (
          <div key={item.product} className="list__item">
            <div>
              <p>{item.name}</p>
              <p className="text-muted">Qty: {item.quantity}</p>
            </div>
            <p>${(item.price * item.quantity).toFixed(2)}</p>
          </div>
        ))}
      </div>
      <div className="cart__summary">
        <p>Total</p>
        <p className="price">${order.total.toFixed(2)}</p>
      </div>
    </section>
  );
};

export default OrderDetail;
