import { useEffect, useState } from 'react';

import api from '../api';
import ProductCard from '../components/ProductCard';

const Home = () => {
  const [products, setProducts] = useState([]);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('');
  const [sort, setSort] = useState('newest');

  useEffect(() => {
    const fetchProducts = async () => {
      const { data } = await api.get('/products', {
        params: { search: query || undefined, category: category || undefined, sort }
      });
      setProducts(data.items);
    };
    fetchProducts();
  }, [query, category, sort]);

  return (
    <section className="container page">
      <div className="hero">
        <div>
          <h1>Elevate your everyday essentials.</h1>
          <p>Discover curated apparel, accessories, and lifestyle goods with effortless checkout.</p>
        </div>
      </div>
      <div className="filters">
        <input
          type="text"
          placeholder="Search products"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
        <select value={category} onChange={(event) => setCategory(event.target.value)}>
          <option value="">All categories</option>
          <option value="Bags">Bags</option>
          <option value="Shoes">Shoes</option>
          <option value="Accessories">Accessories</option>
        </select>
        <select value={sort} onChange={(event) => setSort(event.target.value)}>
          <option value="newest">Newest</option>
          <option value="priceAsc">Price: Low to high</option>
          <option value="priceDesc">Price: High to low</option>
        </select>
      </div>
      <div className="grid">
        {products.map((product) => (
          <ProductCard key={product._id} product={product} />
        ))}
      </div>
    </section>
  );
};

export default Home;
