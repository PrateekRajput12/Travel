import React, { useState } from 'react';
import { motion } from 'framer-motion';
import WhatsAppButton from '../components/WhatsAppButton';
import '../styles/Contact.css';

const Contact = () => {
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        phoneNumber: '',
        destination: '',
        travelDate: '',
        message: ''
    });

    const [errors, setErrors] = useState({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState('');

    const validateForm = () => {
        const newErrors = {};

        if (!formData.fullName.trim()) {
            newErrors.fullName = 'Full name is required';
        }

        if (!formData.email.trim()) {
            newErrors.email = 'Email is required';
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            newErrors.email = 'Email is invalid';
        }

        if (!formData.phoneNumber.trim()) {
            newErrors.phoneNumber = 'Phone number is required';
        } else if (!/^\d{10,}$/.test(formData.phoneNumber.replace(/\D/g, ''))) {
            newErrors.phoneNumber = 'Phone number must be at least 10 digits';
        }

        if (!formData.destination.trim()) {
            newErrors.destination = 'Destination is required';
        }

        if (!formData.travelDate) {
            newErrors.travelDate = 'Travel date is required';
        }

        if (!formData.message.trim()) {
            newErrors.message = 'Message is required';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));

        if (errors[name]) {
            setErrors(prev => ({
                ...prev,
                [name]: ''
            }));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!validateForm()) {
            return;
        }

        setIsSubmitting(true);
        setSubmitStatus('');

        try {
            const whatsappMessage = `Hello, I want to book a travel package.%0A%0AName: ${formData.fullName}%0AEmail: ${formData.email}%0APhone: ${formData.phoneNumber}%0ADestination: ${formData.destination}%0ATravel Date: ${formData.travelDate}%0AMessage: ${formData.message}`;

            const emailSubject = encodeURIComponent('Travel Appointment Booking');
            const emailBody = encodeURIComponent(`Hello, I want to book a travel package.\n\nName: ${formData.fullName}\nEmail: ${formData.email}\nPhone: ${formData.phoneNumber}\nDestination: ${formData.destination}\nTravel Date: ${formData.travelDate}\nMessage: ${formData.message}`);

            setTimeout(() => {
                window.open(`https://wa.me/1234567890?text=${whatsappMessage}`, '_blank');
                window.location.href = `mailto:info@travelhub.com?subject=${emailSubject}&body=${emailBody}`;

                setSubmitStatus('success');
                setFormData({
                    fullName: '',
                    email: '',
                    phoneNumber: '',
                    destination: '',
                    travelDate: '',
                    message: ''
                });
                setIsSubmitting(false);
            }, 1000);

        } catch (error) {
            setSubmitStatus('error');
            setIsSubmitting(false);
        }
    };

    const contactInfo = [
        {
            icon: '📍',
            title: 'Address',
            details: ['123 Travel Street', 'City, Country 12345']
        },
        {
            icon: '📞',
            title: 'Phone',
            details: ['+1 234 567 8900', '+1 234 567 8901']
        },
        {
            icon: '✉️',
            title: 'Email',
            details: ['info@travelhub.com', 'support@travelhub.com']
        },
        {
            icon: '🕐',
            title: 'Working Hours',
            details: ['Monday - Friday: 9AM - 6PM', 'Saturday: 10AM - 4PM', 'Sunday: Closed']
        }
    ];

    return (
        <section id="contact" className="contact section">
            <motion.div
                className="contact-header"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
            >
                <h2 className="section-title">Get in Touch</h2>
                <p className="section-subtitle">
                    Ready to start your next adventure? Contact us today and let us help you plan the perfect trip
                </p>
            </motion.div>

            <div className="contact-content">
                <motion.div
                    className="contact-info-grid"
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                >
                    {contactInfo.map((info, index) => (
                        <motion.div
                            key={info.title}
                            className="contact-info-card"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            whileHover={{ scale: 1.05 }}
                        >
                            <div className="contact-icon">{info.icon}</div>
                            <h3>{info.title}</h3>
                            {info.details.map((detail, idx) => (
                                <p key={idx}>{detail}</p>
                            ))}
                        </motion.div>
                    ))}
                </motion.div>

                <motion.div
                    className="contact-form-container"
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                >
                    <div className="form-header">
                        <h3>Book Your Appointment</h3>
                        <p>Fill out the form below and we'll get back to you soon</p>
                    </div>

                    <form onSubmit={handleSubmit} className="contact-form">
                        <div className="form-row">
                            <div className="form-group">
                                <label className="form-label" htmlFor="fullName">
                                    Full Name *
                                </label>
                                <input
                                    type="text"
                                    id="fullName"
                                    name="fullName"
                                    value={formData.fullName}
                                    onChange={handleInputChange}
                                    className={`form-input ${errors.fullName ? 'error' : ''}`}
                                    placeholder="John Doe"
                                />
                                {errors.fullName && <span className="error-message">{errors.fullName}</span>}
                            </div>

                            <div className="form-group">
                                <label className="form-label" htmlFor="email">
                                    Email Address *
                                </label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleInputChange}
                                    className={`form-input ${errors.email ? 'error' : ''}`}
                                    placeholder="john@example.com"
                                />
                                {errors.email && <span className="error-message">{errors.email}</span>}
                            </div>
                        </div>

                        <div className="form-row">
                            <div className="form-group">
                                <label className="form-label" htmlFor="phoneNumber">
                                    Phone Number *
                                </label>
                                <input
                                    type="tel"
                                    id="phoneNumber"
                                    name="phoneNumber"
                                    value={formData.phoneNumber}
                                    onChange={handleInputChange}
                                    className={`form-input ${errors.phoneNumber ? 'error' : ''}`}
                                    placeholder="+1 234 567 8900"
                                />
                                {errors.phoneNumber && <span className="error-message">{errors.phoneNumber}</span>}
                            </div>

                            <div className="form-group">
                                <label className="form-label" htmlFor="destination">
                                    Destination *
                                </label>
                                <input
                                    type="text"
                                    id="destination"
                                    name="destination"
                                    value={formData.destination}
                                    onChange={handleInputChange}
                                    className={`form-input ${errors.destination ? 'error' : ''}`}
                                    placeholder="Paris, France"
                                />
                                {errors.destination && <span className="error-message">{errors.destination}</span>}
                            </div>
                        </div>

                        <div className="form-group">
                            <label className="form-label" htmlFor="travelDate">
                                Travel Date *
                            </label>
                            <input
                                type="date"
                                id="travelDate"
                                name="travelDate"
                                value={formData.travelDate}
                                onChange={handleInputChange}
                                className={`form-input ${errors.travelDate ? 'error' : ''}`}
                                min={new Date().toISOString().split('T')[0]}
                            />
                            {errors.travelDate && <span className="error-message">{errors.travelDate}</span>}
                        </div>

                        <div className="form-group">
                            <label className="form-label" htmlFor="message">
                                Message *
                            </label>
                            <textarea
                                id="message"
                                name="message"
                                value={formData.message}
                                onChange={handleInputChange}
                                className={`form-textarea ${errors.message ? 'error' : ''}`}
                                placeholder="Tell us about your dream vacation..."
                                rows="4"
                            />
                            {errors.message && <span className="error-message">{errors.message}</span>}
                        </div>

                        <motion.button
                            type="submit"
                            className="btn btn-primary submit-btn"
                            disabled={isSubmitting}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                        >
                            {isSubmitting ? (
                                <span className="btn-content">
                                    <div className="loading-spinner"></div>
                                    Processing...
                                </span>
                            ) : (
                                'Send Message'
                            )}
                        </motion.button>

                        {submitStatus === 'success' && (
                            <motion.div
                                className="success-message"
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                            >
                                ✓ Your message has been sent successfully! We'll contact you soon.
                            </motion.div>
                        )}

                        {submitStatus === 'error' && (
                            <motion.div
                                className="error-message-global"
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                            >
                                ✗ Something went wrong. Please try again later.
                            </motion.div>
                        )}
                    </form>
                </motion.div>
            </div>

            <motion.div
                className="map-section"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
            >
                <h3>Find Our Office</h3>
                <div className="map-container">
                    <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3024.1234567890!2d-74.0059413!3d40.7127837!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25a316bb8c6b5%3A0x4b5f5f5f5f5f5f5f!2sEmpire%20State%20Building!5e0!3m2!1sen!2sus!4v1234567890"
                        width="100%"
                        height="400"
                        style={{ border: 0, borderRadius: '15px' }}
                        allowFullScreen=""
                        loading="lazy"
                        title="TravelHub Office Location"
                    />
                </div>
            </motion.div>

            <WhatsAppButton />
        </section>
    );
};

export default Contact;
