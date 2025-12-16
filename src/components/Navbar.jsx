import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "./CartContext";

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const { getTotalItems } = useCart();

    const toggleMenu = () => {
        setIsOpen(!isOpen);
    };

    return (
        <nav className="navbar">
            <div className="navbar-logo">
                <span className="logo-icon">🍕</span>
                MenuPizza
            </div>
            <div className={`navbar-links ${isOpen ? "open" : ""}`}>
                <Link to="/" onClick={() => setIsOpen(false)}>Home</Link>
                <Link to="/menu" onClick={() => setIsOpen(false)}>Menu</Link>
                <Link to="/cart" onClick={() => setIsOpen(false)} style={{ position: 'relative' }}>
                    Cart 🛒
                    {getTotalItems() > 0 && (
                        <span style={{
                            position: 'absolute',
                            top: '-8px',
                            right: '-8px',
                            background: '#ff6b00',
                            color: '#fff',
                            borderRadius: '50%',
                            width: '20px',
                            height: '20px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '0.8rem',
                            fontWeight: 'bold'
                        }}>
                            {getTotalItems()}
                        </span>
                    )}
                </Link>
                <Link to="/about" onClick={() => setIsOpen(false)}>About</Link>
                <Link to="/contact" onClick={() => setIsOpen(false)}>Contact</Link>
            </div>
            <div className="navbar-toggle" onClick={toggleMenu}>
                <div className="bar"></div>
                <div className="bar"></div>
                <div className="bar"></div>
            </div>
        </nav>
    );
}

export default Navbar;
