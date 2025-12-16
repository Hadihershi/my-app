import React from "react";
import Navbar from "./Navbar";

const About = () => {
    const features = [
        {title: "Fresh Ingredients", description: "We use only the freshest ingredients to make our pizzas.", icon: "🥬"},
        {title: "Variety of Options", description: "From classic to gourmet, we have a pizza for every taste.", icon: "🍕"},
        {title: "Fast Delivery", description: "Get your pizza hot and fresh, delivered right to your door.", icon: "🚀"},
        {title: "Easy Online Ordering", description: "Order your favorite pizzas quickly and easily through our website.", icon: "📱"},
        {title: "Customer Satisfaction", description: "We prioritize our customers' happiness with every order.", icon: "⭐"},
        {title: "Special Deals", description: "Enjoy regular promotions and discounts on our delicious pizzas.", icon: "💰"},
        {title: "Customizable Pizzas", description: "Create your own pizza with our wide range of toppings and sauces.", icon: "🎨"},
        {title: "Family Friendly", description: "A welcoming atmosphere for families to enjoy great food together.", icon: "👨‍👩‍👧‍👦"},
    ];

    return (
        <div className="about-container">
            <Navbar />
            <div className="about-content">
                <div className="about-hero">
                    <h1>About MenuPizza</h1>
                    <p className="about-intro">At MenuPizza, we are passionate about delivering the best pizza experience to our customers. Our mission is to provide delicious, high-quality pizzas made with fresh ingredients and a variety of options to satisfy every craving.</p>
                </div>

                <h2 className="section-title">Why Choose Us?</h2>
                <div className="features-grid">
                    {features.map((feature, index) => (
                        <div key={index} className="feature-box">
                            <div className="feature-icon-large">{feature.icon}</div>
                            <h3>{feature.title}</h3>
                            <p>{feature.description}</p>
                        </div>
                    ))}
                </div>

                <div className="cta-section">
                    <p className="cta-text">Join us at MenuPizza and discover your new favorite pizza today!</p>
                </div>
            </div>
        </div>
    );
}

export default About;
