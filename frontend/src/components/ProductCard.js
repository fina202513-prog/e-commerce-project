import React from 'react';

const ProductCard = ({ product, onAddToCart }) => {
  return (
    <div style={styles.card}>
      <div style={styles.imageContainer}>
        <div style={styles.placeholderImage}>
          📦
        </div>
      </div>
      <div style={styles.content}>
        <h3 style={styles.name}>{product.name}</h3>
        <p style={styles.category}>{product.category}</p>
        <p style={styles.description}>{product.description?.substring(0, 80)}...</p>
        <div style={styles.priceRow}>
          <span style={styles.price}>${product.price}</span>
          {product.offer && (
            <span style={styles.offer}>{product.offer}</span>
          )}
        </div>
        <div style={styles.rating}>
          {'⭐'.repeat(Math.floor(product.rating || 0))}
          <span style={styles.ratingValue}>({product.rating || 0})</span>
        </div>
        <button 
          onClick={() => onAddToCart(product)}
          style={styles.button}
          disabled={product.stock === 0}
        >
          {product.stock > 0 ? 'Add to Cart' : 'Out of Stock'}
        </button>
      </div>
    </div>
  );
};

const styles = {
  card: {
    background: 'white',
    borderRadius: '10px',
    overflow: 'hidden',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
    transition: 'transform 0.3s, box-shadow 0.3s',
    cursor: 'pointer'
  },
  imageContainer: {
    height: '200px',
    background: '#f5f5f5',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '48px'
  },
  placeholderImage: {
    fontSize: '64px'
  },
  content: {
    padding: '15px'
  },
  name: {
    margin: '0 0 10px 0',
    fontSize: '18px',
    color: '#333'
  },
  category: {
    color: '#666',
    fontSize: '14px',
    margin: '0 0 10px 0'
  },
  description: {
    color: '#777',
    fontSize: '14px',
    margin: '0 0 10px 0',
    lineHeight: '1.4'
  },
  priceRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    marginBottom: '10px'
  },
  price: {
    fontSize: '20px',
    fontWeight: 'bold',
    color: '#667eea'
  },
  offer: {
    background: '#ff4757',
    color: 'white',
    padding: '2px 8px',
    borderRadius: '5px',
    fontSize: '12px'
  },
  rating: {
    display: 'flex',
    alignItems: 'center',
    gap: '5px',
    marginBottom: '15px'
  },
  ratingValue: {
    color: '#666',
    fontSize: '14px'
  },
  button: {
    width: '100%',
    padding: '10px',
    background: '#667eea',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    fontSize: '16px',
    transition: 'background 0.3s'
  }
};

export default ProductCard;