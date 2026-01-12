import React from 'react';
import { motion } from 'framer-motion';
import '../styles/WhatsAppButton.css';

const WhatsAppButton = ({ phoneNumber = "1234567890", message = "Hello! I'm interested in your travel packages." }) => {
    const handleClick = () => {
        const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
        window.open(whatsappUrl, '_blank');
    };

    return (
        <motion.button
            className="whatsapp-float"
            onClick={handleClick}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
                delay: 1,
                type: "spring",
                stiffness: 260,
                damping: 20
            }}
            aria-label="Contact on WhatsApp"
        >
            <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
            >
                <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M18.403 5.633A8.919 8.919 0 0 0 12.053 3c-4.948 0-8.976 4.027-8.978 8.977 0 1.582.413 3.126 1.198 4.488L3 21.116l4.759-1.249a8.981 8.981 0 0 0 4.29 1.093h.004c4.947 0 8.975-4.027 8.977-8.977a8.926 8.926 0 0 0-2.627-6.35m-6.35 13.812h-.003a7.446 7.446 0 0 1-3.798-1.041l-.272-.162-2.824.741.753-2.753-.177-.282a7.448 7.448 0 0 1-1.141-3.974c.002-4.11 3.347-7.456 7.456-7.456a7.413 7.413 0 0 1 5.275 2.188 7.42 7.42 0 0 1 2.183 5.279c-.002 4.11-3.347 7.456-7.452 7.456m4.088-5.589c-.224-.112-1.322-.652-1.527-.727-.205-.074-.354-.112-.504.112-.149.224-.58.727-.711.876-.131.149-.262.168-.486.056-.224-.112-.947-.349-1.804-1.114-.667-.595-1.118-1.329-1.249-1.553-.131-.224-.014-.346.098-.458.1-.1.224-.262.336-.393.112-.131.149-.224.224-.374.074-.149.037-.28-.019-.393-.056-.112-.504-1.213-.69-1.662-.185-.449-.371-.388-.504-.395-.13-.006-.28-.006-.429-.006a.823.823 0 0 0-.597.278c-.205.224-.783.764-.783 1.865 0 1.102.803 2.165.915 2.315.112.149 1.582 2.415 3.832 3.389.538.232.956.371 1.283.476.538.171 1.028.147 1.416.089.432-.064 1.322-.541 1.508-1.062.186-.521.186-.968.131-1.062-.056-.094-.205-.149-.429-.261"
                    fill="white"
                />
            </svg>
            <span className="whatsapp-tooltip">Chat with us on WhatsApp</span>
        </motion.button>
    );
};

export default WhatsAppButton;
