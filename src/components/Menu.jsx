
import React, { useState } from 'react';
import Navbar from './Navbar';
import { useCart } from './CartContext';

const Menu = () => {
    const [selectedPizza, setSelectedPizza] = useState(null);
    const { addToCart } = useCart();

    const pizzas = [
        {name: "Margherita", ingredients: "Tomato, Mozzarella, Basil", price: "$8", emoji: "🧀"},
        {name: "Pepperoni", ingredients: "Tomato, Mozzarella, Pepperoni", price: "$10", emoji: "🍕"},
        {name: "Hawaiian", ingredients: "Ham, Pineapple, Mozzarella", price: "$9", emoji: "🍍"},
        {name: "Veggie", ingredients: "Bell Peppers, Olives, Onions, Mushrooms", price: "$9", emoji: "🥬"},
        {name: "BBQ Chicken", ingredients: "BBQ Sauce, Chicken, Red Onions", price: "$11", emoji: "🍗"},
        {name: "Four Cheese", ingredients: "Mozzarella, Parmesan, Gorgonzola, Ricotta", price: "$12", emoji: "🧀"},
        {name: "Meat Lovers", ingredients: "Pepperoni, Sausage, Ham, Bacon", price: "$13", emoji: "🥓"},
        {name: "Spinach & Feta", ingredients: "Spinach, Feta Cheese, Olives", price: "$10", emoji: "🥗"},
        {name: "Buffalo Chicken", ingredients: "Buffalo Sauce, Chicken, Blue Cheese", price: "$11", emoji: "🌶️"},
        {name: "Mediterranean", ingredients: "Olives, Feta, Sun-dried Tomatoes", price: "$12", emoji: "🫒"},
        {name: "Supreme", ingredients: "Pepperoni, Sausage, Peppers, Onions, Olives", price: "$14", emoji: "👑"},
        {name: "Pesto Chicken", ingredients: "Pesto Sauce, Chicken, Sun-dried Tomatoes", price: "$12", emoji: "🌿"},
        {name: "Classic Cheese", ingredients: "Tomato, Extra Mozzarella", price: "$7", emoji: "🧀"},
        {name: "Mushroom Delight", ingredients: "Mushrooms, Garlic, Herbs", price: "$9", emoji: "🍄"},
        {name: "Taco Pizza", ingredients: "Ground Beef, Lettuce, Tomato, Cheddar", price: "$13", emoji: "🌮"},
        {name: "White Pizza", ingredients: "Ricotta, Mozzarella, Garlic, Spinach", price: "$10", emoji: "⚪"},
        {name: "Buffalo Veggie", ingredients: "Buffalo Sauce, Peppers, Onions, Mushrooms", price: "$11", emoji: "🌶️"},
        {name: "Chicken Alfredo", ingredients: "Alfredo Sauce, Chicken, Spinach", price: "$12", emoji: "🍗"},
        {name: "Truffle Mushroom", ingredients: "Truffle Oil, Mushrooms, Garlic", price: "$16", emoji: "🍄"},
        {name: "Caprese Pizza", ingredients: "Fresh Mozzarella, Basil, Balsamic", price: "$11", emoji: "🍅"},
        {name: "Philly Cheesesteak", ingredients: "Steak, Bell Peppers, Onions", price: "$14", emoji: "🥩"},
        {name: "Greek Pizza", ingredients: "Feta, Olives, Spinach, Red Onions", price: "$12", emoji: "🇬🇷"},
        {name: "BBQ Pulled Pork", ingredients: "BBQ Sauce, Pulled Pork, Red Onions", price: "$14", emoji: "🐷"},
        {name: "Spicy Italian", ingredients: "Spicy Sausage, Pepperoni, Red Pepper", price: "$13", emoji: "🌶️"},
        {name: "Chicken Bacon Ranch", ingredients: "Ranch Sauce, Chicken, Bacon", price: "$13", emoji: "🥓"}
    ];

    return (
        <div className="menu-page">
            <Navbar />
            <div className="menu-container">
                <div className="menu-header">
                    <h1>Our Delicious Menu</h1>
                    <p>Choose from our wide selection of mouth-watering pizzas</p>
                </div>
                
                <div className="pizza-grid">
                    {pizzas.map((pizza, index) => (
                        <div key={index} className="pizza-card">
                            <div className="pizza-emoji">{pizza.emoji}</div>
                            <h2 className="pizza-name">{pizza.name}</h2>
                            <p className="pizza-ingredients">{pizza.ingredients}</p>
                            <div className="pizza-price">{pizza.price}</div>
                            <div className="pizza-actions">
                                <button
                                    className="btn-order"
                                    onClick={() => {
                                        addToCart(pizza);
                                        alert(`${pizza.name} added to cart!`);
                                    }}
                                >
                                    Order Now
                                </button>
                                <button
                                    className="btn-details"
                                    onClick={() => setSelectedPizza(pizza)}
                                >
                                    Details
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {selectedPizza && (
                <div className="modal-overlay" onClick={() => setSelectedPizza(null)}>
                    <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                        <button className="modal-close" onClick={() => setSelectedPizza(null)}>×</button>
                        <h2>{selectedPizza.emoji} {selectedPizza.name}</h2>
                        <p><strong>Ingredients:</strong> {selectedPizza.ingredients}</p>
                        <p><strong>Price:</strong> {selectedPizza.price}</p>
                        <button
                            className="btn-order-modal"
                            onClick={() => {
                                addToCart(selectedPizza);
                                setSelectedPizza(null);
                                alert(`${selectedPizza.name} added to cart!`);
                            }}
                        >
                            Add to Cart
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Menu;
