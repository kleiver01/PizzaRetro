import React from 'react';
import { motion } from 'framer-motion';
import { FaFacebookF, FaInstagram, FaTwitter } from 'react-icons/fa';

const Footer = () => {
  return (
    <motion.footer
      className="bg-black bg-opacity-70 backdrop-blur-sm p-8 text-center shadow-neon-green-top"
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 50, damping: 10, delay: 0.2 }}
    >
      <div className="container mx-auto">
        <p className="text-neon-blue text-lg mb-4 drop-shadow-neon-blue">
          © {new Date().getFullYear()} PizzaRetro. Todos los derechos reservados.
        </p>
        <div className="flex justify-center space-x-6 mb-4">
          <motion.a
            href="#"
            className="text-neon-pink hover:text-neon-green transition-colors duration-300 text-3xl drop-shadow-neon-pink"
            whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.9 }}
          >
            <FaFacebookF />
          </motion.a>
          <motion.a
            href="#"
            className="text-neon-pink hover:text-neon-green transition-colors duration-300 text-3xl drop-shadow-neon-pink"
            whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.9 }}
          >
            <FaInstagram />
          </motion.a>
          <motion.a
            href="#"
            className="text-neon-pink hover:text-neon-green transition-colors duration-300 text-3xl drop-shadow-neon-pink"
            whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.9 }}
          >
            <FaTwitter />
          </motion.a>
        </div>
        <p className="text-gray-500 text-sm">
          Diseñado con <span className="text-neon-purple">amor</span> y <span className="text-neon-pink">neón</span>.
        </p>
      </div>
    </motion.footer>
  );
};

export default Footer;