import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

import api from '../api';

const AdminDashboard = () => {
  const [summary, setSummary] = useState({ totalSales: 0, ordersCount: 0 });

  useEffect(() => {
    const fetchSummary = async () => {
      const { data } = await api.get('/orders/analytics/summary');
      setSummary(data);
    };
    fetchSummary();
  }, []);

  return (
    <section className="container page">
      <h2>Admin dashboard</h2>
      <div className="stats">
        <div className="card">
          <p className="text-muted">Total sales</p>
          <h3>${summary.totalSales.toFixed(2)}</h3>
        </div>
        <div className="card">
          <p className="text-muted">Orders</p>
          <h3>{summary.ordersCount}</h3>
        </div>
      </div>
      <div className="admin-links">
        <Link className="btn btn--primary" to="/admin/products">
          Manage products
        </Link>
        <Link className="btn btn--ghost" to="/admin/orders">
          Manage orders
        </Link>
      </div>
    </section>
  );
};

export default AdminDashboard;
