import React from 'react';
import { useParams, Link } from 'react-router-dom';

const ProductDetail = () => {
  const { id } = useParams();

  // Data dummy yang sama dengan Products.jsx (Simulasi database)
  const products = [
    { id: 1, name: 'Laptop', price: 12000000, category: 'Electronics', description: 'Laptop performa tinggi untuk kerja dan gaming.' },
    { id: 2, name: 'Smartphone', price: 5000000, category: 'Electronics', description: 'Smartphone canggih dengan kamera terbaik.' },
    { id: 3, name: 'Headphones', price: 800000, category: 'Electronics', description: 'Suara jernih dengan noise cancelling.' },
    { id: 4, name: 'Book', price: 150000, category: 'Education', description: 'Buku best seller untuk pembelajaran.' },
    { id: 5, name: 'Desk Lamp', price: 300000, category: 'Home', description: 'Lampu meja hemat energi dan terang.' },
  ];

  const product = products.find(p => p.id === parseInt(id));

  if (!product) {
    return (
      <div className="page product-detail">
        <h2>Produk tidak ditemukan!</h2>
        <Link to="/products" className="btn btn-primary">Kembali ke Products</Link>
      </div>
    );
  }

  return (
    <div className="page">
      <h1>Detail Produk</h1>
      <div className="product-detail">
        <h2>{product.name}</h2>
        <div className="product-info">
            <p className="price">Rp {product.price.toLocaleString('id-ID')}</p>
            <p className="category">Category: {product.category}</p>
            <p><strong>Deskripsi:</strong> {product.description}</p>
        </div>
        <div className="product-actions">
          <button className="btn btn-primary">Buy Now</button>
          <Link to="/products" className="btn btn-secondary">
            Back to List
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;