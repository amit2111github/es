import React from 'react';

const ProductList = ({ products }) => {
  if (!products || products.length === 0) {
    return (
      <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
        No products found. Use the search bar to find products.
      </div>
    );
  }

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.5rem', marginTop: '1.5rem' }}>
      {products.map((product) => (
        <div key={product.id || product._id} className="card" style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
            <h3 style={{ fontSize: '1.25rem', margin: 0 }}>{product.name}</h3>
            <span style={{ 
              backgroundColor: 'rgba(56, 189, 248, 0.1)', 
              color: 'var(--accent-color)', 
              padding: '0.2rem 0.5rem', 
              borderRadius: '4px',
              fontWeight: '600',
              fontSize: '0.9rem'
            }}>
              {product.currency} {product.price}
            </span>
          </div>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', flexGrow: 1 }}>{product.description}</p>
          <div style={{ marginTop: '0.5rem', fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'flex', justifyContent: 'space-between' }}>
            <span>Stock: {product.stock}</span>
            <span>ID: {product.id}</span>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ProductList;
