import React, { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import { cartService } from '../services/cartService';
import { checkoutService } from '../services/checkoutService';
import { AuthContext } from '../context/AuthContext';

const CartPage = () => {
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(true);
  const [checkoutLoading, setCheckoutLoading] = useState(false);
  const [shippingAddress, setShippingAddress] = useState({
    street: '',
    city: '',
    state: '',
    zipCode: '',
    country: ''
  });
  const [showCheckout, setShowCheckout] = useState(false);
  const { isAuthenticated } = useContext(AuthContext);

  useEffect(() => {
    if (isAuthenticated) {
      fetchCart();
    }
  }, [isAuthenticated]);

  const fetchCart = async () => {
    try {
      setLoading(true);
      const data = await cartService.getCart();
      setCart(data);
    } catch (err) {
      console.error('Failed to load cart', err);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateQuantity = async (productId, quantity) => {
    if (quantity < 1) return;
    try {
      await cartService.updateQuantity(productId, quantity);
      await fetchCart();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to update quantity');
    }
  };

  const handleRemoveItem = async (productId) => {
    if (window.confirm('Remove this item from cart?')) {
      try {
        await cartService.removeFromCart(productId);
        await fetchCart();
      } catch (err) {
        alert('Failed to remove item');
      }
    }
  };

  const handleClearCart = async () => {
    if (window.confirm('Clear entire cart?')) {
      try {
        await cartService.clearCart();
        await fetchCart();
      } catch (err) {
        alert('Failed to clear cart');
      }
    }
  };

  const handleCheckout = async () => {
    if (!shippingAddress.street || !shippingAddress.city || !shippingAddress.zipCode) {
      alert('Please fill in all shipping address fields');
      return;
    }

    try {
      setCheckoutLoading(true);
      const order = await checkoutService.placeOrder(shippingAddress);
      alert(`Order placed successfully!\nOrder ID: ${order.orderId}\nTotal: $${order.amount}`);
      setCart(null);
      setShowCheckout(false);
      setShippingAddress({
        street: '',
        city: '',
        state: '',
        zipCode: '',
        country: ''
      });
    } catch (err) {
      alert(err.response?.data?.message || 'Checkout failed');
    } finally {
      setCheckoutLoading(false);
    }
  };

  const calculateTotal = () => {
    if (!cart || !cart.items) return 0;
    return cart.items.reduce((total, item) => {
      return total + (item.productId.price * item.quantity);
    }, 0);
  };

  if (!isAuthenticated) {
    return (
      <div style={styles.container}>
        <div style={styles.emptyCart}>
          <h2>Please login to view your cart</h2>
          <Link to="/login" style={styles.loginLink}>Login Now</Link>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div style={styles.container}>
        <div style={styles.loading}>Loading cart...</div>
      </div>
    );
  }

  if (!cart || !cart.items || cart.items.length === 0) {
    return (
      <div style={styles.container}>
        <div style={styles.emptyCart}>
          <h2>Your cart is empty</h2>
          <p>Start shopping to add items to your cart</p>
          <Link to="/products" style={styles.shopLink}>Continue Shopping</Link>
        </div>
      </div>
    );
  }

  const total = calculateTotal();

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Shopping Cart</h1>
      
      <div style={styles.cartContainer}>
        <div style={styles.cartItems}>
          {cart.items.map((item) => (
            <div key={item.productId._id} style={styles.cartItem}>
              <div style={styles.itemImage}>
                <div style={styles.placeholderImage}>📦</div>
              </div>
              
              <div style={styles.itemDetails}>
                <h3 style={styles.itemName}>{item.productId.name}</h3>
                <p style={styles.itemCategory}>{item.productId.category}</p>
                <p style={styles.itemPrice}>${item.productId.price}</p>
              </div>
              
              <div style={styles.itemQuantity}>
                <button 
                  onClick={() => handleUpdateQuantity(item.productId._id, item.quantity - 1)}
                  style={styles.qtyBtn}
                >
                  -
                </button>
                <span style={styles.qtyValue}>{item.quantity}</span>
                <button 
                  onClick={() => handleUpdateQuantity(item.productId._id, item.quantity + 1)}
                  style={styles.qtyBtn}
                >
                  +
                </button>
              </div>
              
              <div style={styles.itemTotal}>
                <strong>${(item.productId.price * item.quantity).toFixed(2)}</strong>
              </div>
              
              <button 
                onClick={() => handleRemoveItem(item.productId._id)}
                style={styles.removeBtn}
              >
                Remove
              </button>
            </div>
          ))}
          
          <button onClick={handleClearCart} style={styles.clearCartBtn}>
            Clear Cart
          </button>
        </div>
        
        <div style={styles.cartSummary}>
          <h3>Order Summary</h3>
          <div style={styles.summaryRow}>
            <span>Subtotal:</span>
            <span>${total.toFixed(2)}</span>
          </div>
          <div style={styles.summaryRow}>
            <span>Shipping:</span>
            <span>Free</span>
          </div>
          <div style={styles.summaryRow}>
            <strong>Total:</strong>
            <strong>${total.toFixed(2)}</strong>
          </div>
          
          {!showCheckout ? (
            <button onClick={() => setShowCheckout(true)} style={styles.checkoutBtn}>
              Proceed to Checkout
            </button>
          ) : (
            <div style={styles.checkoutForm}>
              <h4>Shipping Address</h4>
              <input
                type="text"
                placeholder="Street Address"
                value={shippingAddress.street}
                onChange={(e) => setShippingAddress({...shippingAddress, street: e.target.value})}
                style={styles.addressInput}
              />
              <input
                type="text"
                placeholder="City"
                value={shippingAddress.city}
                onChange={(e) => setShippingAddress({...shippingAddress, city: e.target.value})}
                style={styles.addressInput}
              />
              <input
                type="text"
                placeholder="State"
                value={shippingAddress.state}
                onChange={(e) => setShippingAddress({...shippingAddress, state: e.target.value})}
                style={styles.addressInput}
              />
              <input
                type="text"
                placeholder="Zip Code"
                value={shippingAddress.zipCode}
                onChange={(e) => setShippingAddress({...shippingAddress, zipCode: e.target.value})}
                style={styles.addressInput}
              />
              <input
                type="text"
                placeholder="Country"
                value={shippingAddress.country}
                onChange={(e) => setShippingAddress({...shippingAddress, country: e.target.value})}
                style={styles.addressInput}
              />
              <button 
                onClick={handleCheckout} 
                style={styles.placeOrderBtn}
                disabled={checkoutLoading}
              >
                {checkoutLoading ? 'Processing...' : 'Place Order'}
              </button>
              <button 
                onClick={() => setShowCheckout(false)} 
                style={styles.cancelBtn}
              >
                Cancel
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '40px 20px'
  },
  title: {
    fontSize: '32px',
    color: '#333',
    marginBottom: '30px'
  },
  cartContainer: {
    display: 'grid',
    gridTemplateColumns: '1fr 350px',
    gap: '30px'
  },
  cartItems: {
    background: 'white',
    borderRadius: '10px',
    padding: '20px'
  },
  cartItem: {
    display: 'grid',
    gridTemplateColumns: '80px 1fr auto auto auto',
    gap: '15px',
    alignItems: 'center',
    padding: '15px',
    borderBottom: '1px solid #eee'
  },
  itemImage: {
    width: '80px',
    height: '80px',
    background: '#f5f5f5',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: '5px'
  },
  placeholderImage: {
    fontSize: '32px'
  },
  itemDetails: {
    flex: 1
  },
  itemName: {
    margin: '0 0 5px 0',
    fontSize: '16px'
  },
  itemCategory: {
    color: '#666',
    fontSize: '14px',
    margin: '0 0 5px 0'
  },
  itemPrice: {
    color: '#667eea',
    fontWeight: 'bold',
    margin: 0
  },
  itemQuantity: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px'
  },
  qtyBtn: {
    width: '30px',
    height: '30px',
    background: '#f0f0f0',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    fontSize: '18px'
  },
  qtyValue: {
    minWidth: '30px',
    textAlign: 'center'
  },
  itemTotal: {
    fontWeight: 'bold',
    minWidth: '80px'
  },
  removeBtn: {
    background: '#dc3545',
    color: 'white',
    border: 'none',
    padding: '5px 15px',
    borderRadius: '5px',
    cursor: 'pointer'
  },
  clearCartBtn: {
    marginTop: '20px',
    padding: '10px 20px',
    background: '#6c757d',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer'
  },
  cartSummary: {
    background: 'white',
    borderRadius: '10px',
    padding: '20px',
    height: 'fit-content',
    position: 'sticky',
    top: '20px'
  },
  summaryRow: {
    display: 'flex',
    justifyContent: 'space-between',
    marginBottom: '15px'
  },
  checkoutBtn: {
    width: '100%',
    padding: '15px',
    background: '#667eea',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    fontSize: '16px',
    cursor: 'pointer',
    marginTop: '20px'
  },
  checkoutForm: {
    marginTop: '20px'
  },
  addressInput: {
    width: '100%',
    padding: '10px',
    marginBottom: '10px',
    border: '1px solid #ddd',
    borderRadius: '5px',
    fontSize: '14px'
  },
  placeOrderBtn: {
    width: '100%',
    padding: '12px',
    background: '#28a745',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    marginTop: '10px'
  },
  cancelBtn: {
    width: '100%',
    padding: '12px',
    background: '#6c757d',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    marginTop: '10px'
  },
  emptyCart: {
    textAlign: 'center',
    padding: '60px 20px',
    background: 'white',
    borderRadius: '10px'
  },
  shopLink: {
    display: 'inline-block',
    marginTop: '20px',
    padding: '12px 30px',
    background: '#667eea',
    color: 'white',
    textDecoration: 'none',
    borderRadius: '5px'
  },
  loginLink: {
    display: 'inline-block',
    marginTop: '20px',
    padding: '12px 30px',
    background: '#667eea',
    color: 'white',
    textDecoration: 'none',
    borderRadius: '5px'
  },
  loading: {
    textAlign: 'center',
    padding: '50px'
  }
};

export default CartPage;