import React, { useState } from "react";
import Navbar from "./Navbar";

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        alert('Thank you for your message! We will get back to you soon.');
        setFormData({ name: '', email: '', message: '' });
    };

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    return (
        <div className="contact-page">
            <Navbar />
            <div className="contact-container">
                <h1>Contact Us</h1>
                <p className="contact-intro">
                    If you have any questions about our delicious pizza menu or special
                    orders, please feel free to reach out using the contact details below.
                </p>

                <div className="contact-content">
                    <div className="contact-info-section">
                        <div className="info-card">
                            <span className="info-icon">📍</span>
                            <h3>Location</h3>
                            <address>
                                123 Pizza Street<br />
                                Your City, ST 12345
                            </address>
                        </div>

                        <div className="info-card">
                            <span className="info-icon">📞</span>
                            <h3>Phone</h3>
                            <p>
                                <a href="tel:+1234567890">+1 (234) 567-890</a>
                            </p>
                        </div>

                        <div className="info-card">
                            <span className="info-icon">✉️</span>
                            <h3>Email</h3>
                            <p>
                                <a href="mailto:info@menupizza.com">info@menupizza.com</a>
                            </p>
                        </div>

                        <div className="info-card">
                            <span className="info-icon">⏰</span>
                            <h3>Hours</h3>
                            <p>
                                Mon - Fri: 11:00 AM - 10:00 PM<br />
                                Sat - Sun: 12:00 PM - 11:00 PM
                            </p>
                        </div>
                    </div>

                    <div className="contact-form-section">
                        <h3>Send Us a Message</h3>
                        <form onSubmit={handleSubmit} className="contact-form">
                            <div className="form-group">
                                <label htmlFor="name">Name</label>
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                    placeholder="Your Name"
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="email">Email</label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                    placeholder="your@email.com"
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="message">Message</label>
                                <textarea
                                    id="message"
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    required
                                    rows="5"
                                    placeholder="Your message..."
                                ></textarea>
                            </div>

                            <button type="submit" className="submit-button">Send Message</button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Contact;
