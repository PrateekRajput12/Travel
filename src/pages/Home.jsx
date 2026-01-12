import React from 'react';
import { motion } from 'framer-motion';
import '../styles/Home.css';

const Home = () => {
    const scrollToSection = (sectionId) => {
        const element = document.getElementById(sectionId);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <section id="home" className="hero">
            <div className="hero-background">
                <div className="hero-overlay"></div>
            </div>

            <motion.div
                className="hero-content"
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
            >
                <motion.h1
                    className="hero-title"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                >
                    Explore the World With Us
                </motion.h1>

                <motion.p
                    className="hero-subtitle"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                >
                    Discover amazing destinations, create unforgettable memories, and embark on the adventure of a lifetime with our expert travel guidance.
                </motion.p>

                <motion.div
                    className="hero-buttons"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                >
                    <motion.button
                        className="btn btn-primary hero-btn"
                        onClick={() => scrollToSection('contact')}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        Book Now
                    </motion.button>

                    <motion.button
                        className="btn btn-secondary hero-btn"
                        onClick={() => scrollToSection('contact')}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        Contact Us
                    </motion.button>
                </motion.div>
            </motion.div>

            <motion.div
                className="hero-features"
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.8 }}
            >
                {[
                    { icon: '✈️', title: '500+ Destinations', desc: 'Explore the world\'s most amazing places', delay: 0.9 },
                    { icon: '🏆', title: 'Expert Guidance', desc: 'Professional travel consultants', delay: 1.0 },
                    { icon: '💰', title: 'Best Prices', desc: 'Competitive rates and exclusive deals', delay: 1.1 },
                ].map((feature, index) => (
                    <motion.div
                        key={index}
                        className="feature"
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.6, delay: feature.delay }}
                        viewport={{ once: true }}
                        whileHover={{ y: -5 }}
                    >
                        <div className="feature-icon">{feature.icon}</div>
                        <h3>{feature.title}</h3>
                        <p>{feature.desc}</p>
                    </motion.div>
                ))}
            </motion.div>

            <motion.div
                className="scroll-indicator"
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
            >
                <div className="scroll-arrow"></div>
                <span>Scroll Down</span>
            </motion.div>
        </section>
    );
};

export default Home;
