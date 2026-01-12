import React, { useState } from 'react';
import { motion } from 'framer-motion';
import '../styles/Services.css';

const Services = () => {
  const [activeCategory, setActiveCategory] = useState('all');

  const packages = [
    {
      id: 1,
      category: 'domestic',
      title: 'Golden Triangle Tour',
      location: 'Delhi, Agra, Jaipur',
      price: '$299',
      duration: '5 Days / 4 Nights',
      image:
        'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      features: ['Hotel Accommodation', 'Daily Breakfast', 'Sightseeing', 'Transportation'],
      rating: 4.8,
    },
    {
      id: 2,
      category: 'domestic',
      title: 'Kerala Backwaters',
      location: 'Alleppey, Munnar, Thekkady',
      price: '$399',
      duration: '6 Days / 5 Nights',
      image:
        'https://images.unsplash.com/photo-1544735716-392fe2489ffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      features: ['Houseboat Stay', 'Meals Included', 'Spice Plantation Tour', 'Kathakali Show'],
      rating: 4.9,
    },
    {
      id: 3,
      category: 'international',
      title: 'Dubai Luxury',
      location: 'Dubai, UAE',
      price: '$899',
      duration: '4 Days / 3 Nights',
      image:
        'https://images.unsplash.com/photo-1512453979798-5ea266f88894?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      features: ['Burj Khalifa', 'Desert Safari', 'Dhow Cruise', 'Shopping Tours'],
      rating: 4.7,
    },
    {
      id: 4,
      category: 'international',
      title: 'Singapore Adventure',
      location: 'Singapore',
      price: '$799',
      duration: '5 Days / 4 Nights',
      image:
        'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      features: ['Universal Studios', 'Gardens by the Bay', 'Sentosa Island', 'Night Safari'],
      rating: 4.8,
    },
    {
      id: 5,
      category: 'honeymoon',
      title: 'Maldives Paradise',
      location: 'Maldives',
      price: '$1299',
      duration: '5 Days / 4 Nights',
      image:
        'https://images.unsplash.com/photo-1540202404-1b927e35fa32?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      features: ['Overwater Villa', 'All Meals', 'Spa Treatment', 'Water Sports'],
      rating: 5.0,
    },
    {
      id: 6,
      category: 'honeymoon',
      title: 'Bali Romance',
      location: 'Bali, Indonesia',
      price: '$699',
      duration: '6 Days / 5 Nights',
      image:
        'https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      features: ['Private Villa', 'Candlelight Dinner', 'Couple Spa', 'Temple Tours'],
      rating: 4.9,
    },
    {
      id: 7,
      category: 'adventure',
      title: 'Himalayan Trek',
      location: 'Nepal',
      price: '$599',
      duration: '7 Days / 6 Nights',
      image:
        'https://images.unsplash.com/photo-1544735716-392fe2489ffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      features: ['Mountain Guide', 'Camping Equipment', 'Meals', 'Permits'],
      rating: 4.7,
    },
    {
      id: 8,
      category: 'adventure',
      title: 'African Safari',
      location: 'Kenya, Tanzania',
      price: '$1499',
      duration: '8 Days / 7 Nights',
      image:
        'https://images.unsplash.com/photo-1516426122078-c23e76319801?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      features: ['Game Drives', 'Luxury Lodges', 'All Meals', 'Professional Guide'],
      rating: 4.9,
    },
  ];

  const categories = [
    { id: 'all', name: 'All Packages', icon: '🌍' },
    { id: 'domestic', name: 'Domestic Tours', icon: '🏛️' },
    { id: 'international', name: 'International Tours', icon: '✈️' },
    { id: 'honeymoon', name: 'Honeymoon Packages', icon: '💕' },
    { id: 'adventure', name: 'Adventure Trips', icon: '🏔️' },
  ];

  const filteredPackages =
    activeCategory === 'all' ? packages : packages.filter((pkg) => pkg.category === activeCategory);

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <span key={i} className={i < Math.floor(rating) ? 'star filled' : 'star'}>
        ★
      </span>
    ));
  };

  return (
    <section id="services" className="services section">
      {/* Header */}
      <motion.div
        className="services-header"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <h2 className="section-title">Our Travel Packages</h2>
        <p className="section-subtitle">
          Discover our carefully curated travel packages designed to create unforgettable memories
        </p>
      </motion.div>

      {/* Category Filters */}
      <motion.div
        className="category-filters"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        viewport={{ once: true }}
      >
        {categories.map((category) => (
          <motion.button
            key={category.id}
            className={`category-btn ${activeCategory === category.id ? 'active' : ''}`}
            onClick={() => setActiveCategory(category.id)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <span className="category-icon">{category.icon}</span>
            <span>{category.name}</span>
          </motion.button>
        ))}
      </motion.div>

      {/* Packages Grid */}
      <div className="packages-grid">
        {filteredPackages.map((pkg, index) => (
          <motion.div
            key={pkg.id}
            className="package-card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            viewport={{ once: true }}
            whileHover={{ y: -10 }}
          >
            {/* Image */}
            <div className="package-image">
              <img src={pkg.image} alt={pkg.title} />
              <div className="package-badge">
                <span className="package-price">{pkg.price}</span>
              </div>
            </div>

            {/* Content */}
            <div className="package-content">
              <div className="package-header">
                <h3 className="package-title">{pkg.title}</h3>
                <div className="package-rating">
                  {renderStars(pkg.rating)}
                  <span className="rating-text">({pkg.rating})</span>
                </div>
              </div>

              <div className="package-location">
                <span className="location-icon">📍</span>
                <span>{pkg.location}</span>
              </div>

              <div className="package-duration">
                <span className="duration-icon">⏱️</span>
                <span>{pkg.duration}</span>
              </div>

              <div className="package-features">
                {pkg.features.map((feature, idx) => (
                  <div key={idx} className="feature-item">
                    <span className="feature-check">✓</span>
                    <span>{feature}</span>
                  </div>
                ))}
              </div>

              <motion.button
                className="btn btn-primary package-btn"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  const element = document.getElementById('contact');
                  if (element) element.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                Book Now
              </motion.button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* No Packages Message */}
      {filteredPackages.length === 0 && (
        <motion.div className="no-packages" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <p>No packages found in this category.</p>
        </motion.div>
      )}
    </section>
  );
};

export default Services;
