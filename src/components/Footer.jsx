import React from 'react';
import { motion } from 'framer-motion';
import '../styles/Footer.css';

const Footer = () => {
    const socialLinks = [
        { name: 'Facebook', icon: '📘', href: '#' },
        { name: 'Twitter', icon: '🐦', href: '#' },
        { name: 'Instagram', icon: '📷', href: '#' },
        { name: 'LinkedIn', icon: '💼', href: '#' }
    ];

    const quickLinks = [
        { name: 'Home', href: '#home' },
        { name: 'About Us', href: '#about' },
        { name: 'Services', href: '#services' },
        { name: 'Contact', href: '#contact' }
    ];

    const services = [
        { name: 'Domestic Tours', href: '#services' },
        { name: 'International Tours', href: '#services' },
        { name: 'Honeymoon Packages', href: '#services' },
        { name: 'Adventure Trips', href: '#services' }
    ];

    return (
        <footer className="footer">
            <div className="footer-content">
                {/* Logo & Social */}
                <motion.div
                    className="footer-section"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    <h3 className="footer-logo">TravelHub</h3>
                    <p className="footer-description">
                        Your trusted partner for unforgettable travel experiences.
                        Explore the world with confidence and create memories that last a lifetime.
                    </p>
                    <div className="social-links">
                        {socialLinks.map((social, index) => (
                            <motion.a
                                key={social.name}
                                href={social.href}
                                className="social-link"
                                aria-label={social.name}
                                whileHover={{ scale: 1.2, rotate: 5 }}
                                whileTap={{ scale: 0.9 }}
                                initial={{ opacity: 0, scale: 0 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                transition={{ delay: index * 0.1 }}
                            >
                                {social.icon}
                            </motion.a>
                        ))}
                    </div>
                </motion.div>

                {/* Quick Links */}
                <motion.nav
                    className="footer-section"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                >
                    <h4>Quick Links</h4>
                    <ul className="footer-links">
                        {quickLinks.map((link) => (
                            <li key={link.name}>
                                <a href={link.href}>{link.name}</a>
                            </li>
                        ))}
                    </ul>
                </motion.nav>

                {/* Services */}
                <motion.nav
                    className="footer-section"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                >
                    <h4>Our Services</h4>
                    <ul className="footer-links">
                        {services.map((service) => (
                            <li key={service.name}>
                                <a href={service.href}>{service.name}</a>
                            </li>
                        ))}
                    </ul>
                </motion.nav>

                {/* Contact Info */}
                <motion.div
                    className="footer-section"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                >
                    <h4>Contact Info</h4>
                    <div className="contact-info">
                        <p>📍 123 Travel Street, City, Country</p>
                        <p>📞 +1 234 567 8900</p>
                        <p>✉️ info@travelhub.com</p>
                        <p>🕐 Mon-Fri: 9AM-6PM</p>
                    </div>
                </motion.div>
            </div>

            <motion.div
                className="footer-bottom"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.4 }}
            >
                <p>&copy; 2024 TravelHub. All rights reserved.</p>
            </motion.div>
        </footer>
    );
};

export default Footer;
