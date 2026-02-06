import { useEffect, useState } from 'react';

import api from '../api';

const AdminProducts = () => {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({
    name: '',
    description: '',
    price: '',
    category: '',
    inventory: ''
  });

  const fetchProducts = async () => {
    const { data } = await api.get('/products');
    setProducts(data.items);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();
    const payload = new FormData();
    Object.entries(form).forEach(([key, value]) => payload.append(key, value));
    await api.post('/products', payload, { headers: { 'Content-Type': 'multipart/form-data' } });
    setForm({ name: '', description: '', price: '', category: '', inventory: '' });
    fetchProducts();
  };

  const removeProduct = async (id) => {
    await api.delete(`/products/${id}`);
    fetchProducts();
  };

  return (
    <section className="container page">
      <h2>Products</h2>
      <form className="admin-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Name"
          value={form.name}
          onChange={(event) => setForm({ ...form, name: event.target.value })}
          required
        />
        <input
          type="text"
          placeholder="Description"
          value={form.description}
          onChange={(event) => setForm({ ...form, description: event.target.value })}
          required
        />
        <input
          type="number"
          placeholder="Price"
          value={form.price}
          onChange={(event) => setForm({ ...form, price: event.target.value })}
          required
        />
        <input
          type="text"
          placeholder="Category"
          value={form.category}
          onChange={(event) => setForm({ ...form, category: event.target.value })}
          required
        />
        <input
          type="number"
          placeholder="Inventory"
          value={form.inventory}
          onChange={(event) => setForm({ ...form, inventory: event.target.value })}
          required
        />
        <button type="submit" className="btn btn--primary">
          Create product
        </button>
      </form>
      <div className="list">
        {products.map((product) => (
          <div key={product._id} className="list__item">
            <div>
              <p>{product.name}</p>
              <p className="text-muted">${product.price.toFixed(2)}</p>
            </div>
            <button type="button" className="btn btn--ghost" onClick={() => removeProduct(product._id)}>
              Delete
            </button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default AdminProducts;
