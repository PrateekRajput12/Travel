import React from 'react';
import { motion } from 'framer-motion';
import '../styles/About.css';

const About = () => {
    const values = [
        {
            icon: '🎯',
            title: 'Our Mission',
            description:
                "To provide exceptional travel experiences that inspire adventure, create lasting memories, and connect people with the world's most amazing destinations.",
        },
        {
            icon: '👁️',
            title: 'Our Vision',
            description:
                "To be the world's most trusted travel partner, known for our expertise, reliability, and commitment to creating personalized journeys that exceed expectations.",
        },
        {
            icon: '💎',
            title: 'Our Values',
            description:
                'Integrity, excellence, and customer satisfaction are at the heart of everything we do. We believe in sustainable tourism and responsible travel practices.',
        },
    ];

    const whyChooseUs = [
        {
            icon: '🌍',
            title: 'Global Expertise',
            description: '15+ years of experience in worldwide travel planning',
        },
        {
            icon: '🤝',
            title: 'Personalized Service',
            description: 'Customized itineraries tailored to your preferences',
        },
        {
            icon: '🛡️',
            title: 'Safe & Secure',
            description: '24/7 support and comprehensive travel insurance options',
        },
        {
            icon: '💸',
            title: 'Best Value',
            description: 'Competitive prices with no hidden fees',
        },
        {
            icon: '⭐',
            title: 'Excellence Award',
            description: 'Recognized as the leading travel agency',
        },
        {
            icon: '🌱',
            title: 'Sustainable Travel',
            description: 'Committed to eco-friendly tourism practices',
        },
    ];

    const cardAnimation = {
        initial: { opacity: 0, y: 30 },
        whileInView: { opacity: 1, y: 0 },
        transition: { duration: 0.6 },
        viewport: { once: true },
    };

    return (
        <section id="about" className="about section">
            {/* Header */}
            <motion.div className="about-header" {...cardAnimation}>
                <h2 className="section-title">About TravelHub</h2>
                <p className="section-subtitle">
                    Your gateway to extraordinary travel experiences around the globe
                </p>
            </motion.div>

            {/* Introduction */}
            <motion.div className="about-intro" {...cardAnimation} transition={{ ...cardAnimation.transition, delay: 0.2 }}>
                <h3>Welcome to Your Dream Travel Partner</h3>
                <p>
                    At TravelHub, we believe that travel is not just about reaching a destination—it's about the journey,
                    the experiences, and the memories that last a lifetime. Since our founding, we've been dedicated to
                    creating exceptional travel experiences that inspire, educate, and transform our clients.
                </p>
                <p>
                    Our team of passionate travel experts combines deep industry knowledge with a genuine love for exploration,
                    ensuring that every trip we plan is nothing short of extraordinary. From romantic getaways to family vacations,
                    adventure expeditions to cultural immersions, we craft personalized journeys that exceed expectations.
                </p>
            </motion.div>

            {/* Values Grid */}
            <div className="values-grid">
                {values.map((value, index) => (
                    <motion.article
                        key={value.title}
                        className="value-card"
                        {...cardAnimation}
                        transition={{ ...cardAnimation.transition, delay: index * 0.1 }}
                        whileHover={{ y: -5 }}
                    >
                        <span role="img" aria-label={value.title} className="value-icon">
                            {value.icon}
                        </span>
                        <h4>{value.title}</h4>
                        <p>{value.description}</p>
                    </motion.article>
                ))}
            </div>

            {/* Why Choose Us */}
            <motion.section className="why-choose-section" {...cardAnimation}>
                <h3 className="subsection-title">Why Choose TravelHub?</h3>
                <div className="why-choose-grid">
                    {whyChooseUs.map((item, index) => (
                        <motion.article
                            key={item.title}
                            className="why-card"
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            whileHover={{ scale: 1.05 }}
                        >
                            <span role="img" aria-label={item.title} className="why-icon">
                                {item.icon}
                            </span>
                            <h4>{item.title}</h4>
                            <p>{item.description}</p>
                        </motion.article>
                    ))}
                </div>
            </motion.section>

            {/* Stats Section */}
            <motion.section className="stats-section" {...cardAnimation}>
                <div className="stats-grid">
                    <div className="stat-item">
                        <h4 className="stat-number">50,000+</h4>
                        <p className="stat-label">Happy Travelers</p>
                    </div>
                    <div className="stat-item">
                        <h4 className="stat-number">500+</h4>
                        <p className="stat-label">Destinations</p>
                    </div>
                    <div className="stat-item">
                        <h4 className="stat-number">15+</h4>
                        <p className="stat-label">Years Experience</p>
                    </div>
                    <div className="stat-item">
                        <h4 className="stat-number">98%</h4>
                        <p className="stat-label">Satisfaction Rate</p>
                    </div>
                </div>
            </motion.section>
        </section>
    );
};

export default About;
