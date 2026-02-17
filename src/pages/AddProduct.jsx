import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const AddProduct = () => {
  const [product, setProduct] = useState({ title: '', image: '', price: '', rating: '', description: '', category: '' });
  const navigate = useNavigate();

  const handleChange = (e) => setProduct({ ...product, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('New Product:', product);
    setProduct({ title: '', image: '', price: '', rating: '', description: '', category: '' });
    navigate('/');
  };

  return (
    <div>
      <h1>Add Product</h1>
      <form onSubmit={handleSubmit}>
        <input type="text" name="title" placeholder="Product Name" value={product.title} onChange={handleChange} />
        <input type="url" name="image" placeholder="Image URL" value={product.image} onChange={handleChange} />
        <input type="number" name="price" placeholder="Price" value={product.price} onChange={handleChange} />
        <input type="number" name="rating" placeholder="Rating" value={product.rating} onChange={handleChange} min="0" max="5" />
        <textarea name="description" placeholder="Description" value={product.description} onChange={handleChange}></textarea>
        <input type="text" name="category" placeholder="Category" value={product.category} onChange={handleChange} />
        <button type="submit">Add Product</button>
      </form>
    </div>
  );
};

export default AddProduct;
