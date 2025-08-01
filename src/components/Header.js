import React from 'react';
import { motion } from 'framer-motion';
import { GiPizzaSlice } from 'react-icons/gi';
import { FaPhoneAlt, FaMapMarkerAlt } from 'react-icons/fa';

const Header = () => {
  return (
    <motion.header
      className="relative z-10 p-6 md:p-8 bg-black bg-opacity-70 backdrop-blur-sm shadow-neon-blue"
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 50, damping: 10, delay: 0.2 }}
    >
      <div className="container mx-auto flex flex-col md:flex-row items-center justify-between">
        <motion.div
          className="flex items-center mb-4 md:mb-0"
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <GiPizzaSlice className="text-neon-pink text-5xl md:text-6xl drop-shadow-neon-pink mr-3" />
          <h1 className="font-bold text-5xl md:text-6xl text-neon-green drop-shadow-neon-green font-retro">
            PizzaRetro
          </h1>
        </motion.div>

        <nav>
          <ul className="flex flex-wrap justify-center gap-6 text-lg md:text-xl">
            <motion.li
              whileHover={{ scale: 1.1, color: '#FF00FF' }}
              whileTap={{ scale: 0.9 }}
              className="text-neon-blue hover:text-neon-pink transition-colors duration-300 drop-shadow-neon-blue"
            >
              <a href="#menu">Menú</a>
            </motion.li>
            <motion.li
              whileHover={{ scale: 1.1, color: '#FF00FF' }}
              whileTap={{ scale: 0.9 }}
              className="text-neon-blue hover:text-neon-pink transition-colors duration-300 drop-shadow-neon-blue"
            >
              <a href="#about">Nosotros</a>
            </motion.li>
            <motion.li
              whileHover={{ scale: 1.1, color: '#FF00FF' }}
              whileTap={{ scale: 0.9 }}
              className="text-neon-blue hover:text-neon-pink transition-colors duration-300 drop-shadow-neon-blue"
            >
              <a href="#contact">Contacto</a>
            </motion.li>
          </ul>
        </nav>
      </div>
    </motion.header>
  );
};

export default Header;