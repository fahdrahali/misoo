import { Link } from 'react-router-dom';

import placeholder from '../assets/placeholder.svg';

const ProductCard = ({ product }) => (
  <div className="card">
    <img src={product.imageUrl || placeholder} alt={product.name} className="card__image" />
    <div className="card__body">
      <h3>{product.name}</h3>
      <p className="text-muted">{product.category}</p>
      <p className="price">${product.price.toFixed(2)}</p>
      <Link to={`/products/${product._id}`} className="btn btn--primary">
        View
      </Link>
    </div>
  </div>
);

export default ProductCard;
