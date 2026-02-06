import { useEffect, useState } from 'react';

import api from '../api';

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);

  const fetchOrders = async () => {
    const { data } = await api.get('/orders');
    setOrders(data);
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const updateStatus = async (id, status) => {
    await api.put(`/orders/${id}/status`, { status });
    fetchOrders();
  };

  return (
    <section className="container page">
      <h2>Orders</h2>
      <div className="list">
        {orders.map((order) => (
          <div key={order._id} className="list__item">
            <div>
              <p>Order #{order._id.slice(-6)}</p>
              <p className="text-muted">{order.user?.email}</p>
            </div>
            <select value={order.status} onChange={(event) => updateStatus(order._id, event.target.value)}>
              <option value="pending">Pending</option>
              <option value="paid">Paid</option>
              <option value="processing">Processing</option>
              <option value="shipped">Shipped</option>
              <option value="completed">Completed</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>
        ))}
      </div>
    </section>
  );
};

export default AdminOrders;
