import React from 'react';

const ProductCard = ({ product }) => {
  return (
    <div className="product-card">
      <img src={product.image} alt={product.title} style={{ width: '100px', height: '100px' }} />
      <h3>{product.title}</h3>
      <p>Price: ${product.price}</p>
      <p>Rating: {product.rating?.rate} ({product.rating?.count} reviews)</p>
    </div>
  );
};

export default ProductCard;
