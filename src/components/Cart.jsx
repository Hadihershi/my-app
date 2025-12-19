import React, { useState } from 'react';
import { useCart } from './CartContext';
import Navbar from './Navbar';
import api from '../services/api';

const Cart = () => {
    const { cartItems, removeFromCart, updateQuantity, getTotalPrice, clearCart } = useCart();
    const [customerInfo, setCustomerInfo] = useState({
        name: '',
        email: '',
        phone: '',
        address: ''
    });
    const [orderPlaced, setOrderPlaced] = useState(false);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setCustomerInfo(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handlePlaceOrder = async () => {
        if (!customerInfo.name || !customerInfo.email || !customerInfo.phone || !customerInfo.address) {
            alert('Please fill in all customer information fields.');
            return;
        }

        try {
            // Calculate totals
            const subtotal = getTotalPrice();
            const tax = subtotal * 0.08;
            const delivery_fee = 2.99;
            const total = subtotal + tax + delivery_fee;

            // Send order to database via API
            const response = await api.orders.create({
                customer: customerInfo,
                items: cartItems,
                subtotal: subtotal,
                tax: tax,
                delivery_fee: delivery_fee,
                total_amount: total
            });

            console.log('✅ Order saved to database:', response);
            alert(`🎉 Order #${response.data.order_id} placed successfully!\n\nTotal: $${total.toFixed(2)}`);
            
            setOrderPlaced(true);
            clearCart();
        } catch (error) {
            console.error('❌ Failed to place order:', error);
            alert('Failed to place order. Please make sure the backend server is running and try again.');
        }
    };

    if (orderPlaced) {
        return (
            <div className="menu-page">
                <Navbar />
                <div className="menu-container">
                    <div className="menu-header">
                        <h1>Order Confirmed! 🎉</h1>
                        <p>Thank you for your order. We'll start preparing your delicious pizza right away!</p>
                        <button
                            className="explore-button"
                            onClick={() => setOrderPlaced(false)}
                            style={{ marginTop: '2rem' }}
                        >
                            Order Again
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="menu-page">
            <Navbar />
            <div className="menu-container">
                <div className="menu-header">
                    <h1>Your Cart 🛒</h1>
                    <p>Review your order and complete your purchase</p>
                </div>

                {cartItems.length === 0 ? (
                    <div style={{ textAlign: 'center', padding: '3rem' }}>
                        <h2>Your cart is empty</h2>
                        <p>Add some delicious pizzas to get started!</p>
                    </div>
                ) : (
                    <>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem', marginTop: '3rem' }}>
                            {/* Cart Items */}
                            <div>
                                <h2 style={{ marginBottom: '2rem', color: '#ff8c00' }}>Your Order</h2>
                                {cartItems.map((item, index) => (
                                    <div key={index} style={{
                                        background: 'rgba(255, 255, 255, 0.05)',
                                        padding: '1.5rem',
                                        borderRadius: '15px',
                                        marginBottom: '1rem',
                                        border: '1px solid rgba(255, 107, 0, 0.2)'
                                    }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                            <div>
                                                <h3 style={{ color: '#ff8c00', marginBottom: '0.5rem' }}>
                                                    {item.emoji} {item.name}
                                                </h3>
                                                <p style={{ color: 'rgba(255, 255, 255, 0.7)', marginBottom: '0.5rem' }}>
                                                    {item.ingredients}
                                                </p>
                                                <p style={{ fontWeight: 'bold', color: '#ffa500' }}>
                                                    ${parseFloat(item.price.replace('$', '')) * item.quantity}
                                                </p>
                                            </div>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                                    <button
                                                        onClick={() => updateQuantity(item.name, item.quantity - 1)}
                                                        style={{
                                                            background: 'rgba(255, 107, 0, 0.2)',
                                                            border: 'none',
                                                            borderRadius: '50%',
                                                            width: '30px',
                                                            height: '30px',
                                                            color: '#ff6b00',
                                                            cursor: 'pointer',
                                                            fontSize: '1.2rem'
                                                        }}
                                                    >
                                                        -
                                                    </button>
                                                    <span style={{ color: '#fff', minWidth: '30px', textAlign: 'center' }}>
                                                        {item.quantity}
                                                    </span>
                                                    <button
                                                        onClick={() => updateQuantity(item.name, item.quantity + 1)}
                                                        style={{
                                                            background: 'rgba(255, 107, 0, 0.2)',
                                                            border: 'none',
                                                            borderRadius: '50%',
                                                            width: '30px',
                                                            height: '30px',
                                                            color: '#ff6b00',
                                                            cursor: 'pointer',
                                                            fontSize: '1.2rem'
                                                        }}
                                                    >
                                                        +
                                                    </button>
                                                </div>
                                                <button
                                                    onClick={() => removeFromCart(item.name)}
                                                    style={{
                                                        background: 'rgba(255, 0, 0, 0.2)',
                                                        border: 'none',
                                                        borderRadius: '8px',
                                                        padding: '0.5rem 1rem',
                                                        color: '#ff4444',
                                                        cursor: 'pointer'
                                                    }}
                                                >
                                                    Remove
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                ))}

                                <div style={{
                                    background: 'rgba(255, 107, 0, 0.1)',
                                    padding: '2rem',
                                    borderRadius: '15px',
                                    marginTop: '2rem',
                                    border: '1px solid rgba(255, 107, 0, 0.3)'
                                }}>
                                    <h3 style={{ color: '#ff8c00', marginBottom: '1rem' }}>Order Summary</h3>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                        <span>Subtotal:</span>
                                        <span>${getTotalPrice().toFixed(2)}</span>
                                    </div>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                        <span>Tax (8%):</span>
                                        <span>${(getTotalPrice() * 0.08).toFixed(2)}</span>
                                    </div>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                        <span>Delivery:</span>
                                        <span>$2.99</span>
                                    </div>
                                    <hr style={{ borderColor: 'rgba(255, 107, 0, 0.3)', margin: '1rem 0' }} />
                                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.2rem', fontWeight: 'bold' }}>
                                        <span>Total:</span>
                                        <span>${(getTotalPrice() + getTotalPrice() * 0.08 + 2.99).toFixed(2)}</span>
                                    </div>
                                </div>
                            </div>

                            {/* Customer Information */}
                            <div>
                                <h2 style={{ marginBottom: '2rem', color: '#ff8c00' }}>Customer Information</h2>
                                <div style={{
                                    background: 'rgba(255, 255, 255, 0.05)',
                                    padding: '2rem',
                                    borderRadius: '15px',
                                    border: '1px solid rgba(255, 107, 0, 0.2)'
                                }}>
                                    <div style={{ marginBottom: '1.5rem' }}>
                                        <label style={{ display: 'block', marginBottom: '0.5rem', color: '#ff8c00' }}>
                                            Full Name *
                                        </label>
                                        <input
                                            type="text"
                                            name="name"
                                            value={customerInfo.name}
                                            onChange={handleInputChange}
                                            style={{
                                                width: '100%',
                                                padding: '0.8rem',
                                                borderRadius: '8px',
                                                border: '1px solid rgba(255, 107, 0, 0.3)',
                                                background: 'rgba(255, 255, 255, 0.05)',
                                                color: '#fff',
                                                fontSize: '1rem'
                                            }}
                                            placeholder="Enter your full name"
                                        />
                                    </div>

                                    <div style={{ marginBottom: '1.5rem' }}>
                                        <label style={{ display: 'block', marginBottom: '0.5rem', color: '#ff8c00' }}>
                                            Email *
                                        </label>
                                        <input
                                            type="email"
                                            name="email"
                                            value={customerInfo.email}
                                            onChange={handleInputChange}
                                            style={{
                                                width: '100%',
                                                padding: '0.8rem',
                                                borderRadius: '8px',
                                                border: '1px solid rgba(255, 107, 0, 0.3)',
                                                background: 'rgba(255, 255, 255, 0.05)',
                                                color: '#fff',
                                                fontSize: '1rem'
                                            }}
                                            placeholder="Enter your email"
                                        />
                                    </div>

                                    <div style={{ marginBottom: '1.5rem' }}>
                                        <label style={{ display: 'block', marginBottom: '0.5rem', color: '#ff8c00' }}>
                                            Phone Number *
                                        </label>
                                        <input
                                            type="tel"
                                            name="phone"
                                            value={customerInfo.phone}
                                            onChange={handleInputChange}
                                            style={{
                                                width: '100%',
                                                padding: '0.8rem',
                                                borderRadius: '8px',
                                                border: '1px solid rgba(255, 107, 0, 0.3)',
                                                background: 'rgba(255, 255, 255, 0.05)',
                                                color: '#fff',
                                                fontSize: '1rem'
                                            }}
                                            placeholder="Enter your phone number"
                                        />
                                    </div>

                                    <div style={{ marginBottom: '2rem' }}>
                                        <label style={{ display: 'block', marginBottom: '0.5rem', color: '#ff8c00' }}>
                                            Delivery Address *
                                        </label>
                                        <textarea
                                            name="address"
                                            value={customerInfo.address}
                                            onChange={handleInputChange}
                                            rows="3"
                                            style={{
                                                width: '100%',
                                                padding: '0.8rem',
                                                borderRadius: '8px',
                                                border: '1px solid rgba(255, 107, 0, 0.3)',
                                                background: 'rgba(255, 255, 255, 0.05)',
                                                color: '#fff',
                                                fontSize: '1rem',
                                                resize: 'vertical'
                                            }}
                                            placeholder="Enter your delivery address"
                                        />
                                    </div>

                                    <button
                                        onClick={handlePlaceOrder}
                                        style={{
                                            width: '100%',
                                            padding: '1.2rem',
                                            background: 'linear-gradient(135deg, #ff6b00, #ff8c00)',
                                            color: '#fff',
                                            border: 'none',
                                            borderRadius: '12px',
                                            fontSize: '1.2rem',
                                            fontWeight: 'bold',
                                            cursor: 'pointer',
                                            transition: 'all 0.3s ease'
                                        }}
                                        onMouseOver={(e) => e.target.style.transform = 'translateY(-2px)'}
                                        onMouseOut={(e) => e.target.style.transform = 'translateY(0)'}
                                    >
                                        Place Order - ${(getTotalPrice() + getTotalPrice() * 0.08 + 2.99).toFixed(2)}
                                    </button>
                                </div>
                            </div>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};

export default Cart;
