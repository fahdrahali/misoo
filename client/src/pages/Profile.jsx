import { useEffect, useState } from 'react';

import api from '../api';
import { useAuth } from '../context/AuthContext';

const Profile = () => {
  const { user, setUser } = useAuth();
  const [orders, setOrders] = useState([]);
  const [name, setName] = useState(user?.name || '');

  useEffect(() => {
    const fetchOrders = async () => {
      const { data } = await api.get('/orders/my');
      setOrders(data);
    };
    fetchOrders();
  }, []);

  const updateProfile = async (event) => {
    event.preventDefault();
    const { data } = await api.put('/auth/me', { name });
    setUser(data);
  };

  return (
    <section className="container page">
      <h2>Profile</h2>
      <form className="profile" onSubmit={updateProfile}>
        <label htmlFor="name">Name</label>
        <input id="name" type="text" value={name} onChange={(event) => setName(event.target.value)} />
        <button type="submit" className="btn btn--primary">
          Update profile
        </button>
      </form>
      <h3>Order history</h3>
      <div className="list">
        {orders.map((order) => (
          <div key={order._id} className="list__item">
            <div>
              <p>Order #{order._id.slice(-6)}</p>
              <p className="text-muted">{new Date(order.createdAt).toLocaleDateString()}</p>
            </div>
            <span className="badge">{order.status}</span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Profile;
