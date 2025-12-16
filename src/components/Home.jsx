import React from "react";
import Navbar from "./Navbar";
import { Link } from "react-router-dom";

const Home = () => {
    return (
        <div className="home-container">
            <Navbar />
            <div className="home-content">
                <div className="hero-section">
                    <h1 className="hero-title">Welcome to MenuPizza!</h1>
                    <p className="hero-subtitle">Your favorite pizzas, all in one place.</p>
                    <Link to="/menu" className="explore-button">
                        Explore Our Menu 🍕
                    </Link>
                </div>
                
                <div className="features-home">
                    <div className="feature-card">
                        <span className="feature-icon">🔥</span>
                        <h3>Fresh & Hot</h3>
                        <p>Made fresh daily with quality ingredients</p>
                    </div>
                    <div className="feature-card">
                        <span className="feature-icon">🚀</span>
                        <h3>Fast Delivery</h3>
                        <p>Get your pizza delivered hot to your door</p>
                    </div>
                    <div className="feature-card">
                        <span className="feature-icon">⭐</span>
                        <h3>Best Quality</h3>
                        <p>Premium ingredients in every bite</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Home;
