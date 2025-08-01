import React from 'react';
import { motion } from 'framer-motion';
import { GiPizzaSlice } from 'react-icons/gi';

const HeroSection = () => {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-purple-900 via-black to-blue-900">
      {/* Fondo de cuadrícula retro */}
      <div className="absolute inset-0 z-0 opacity-20">
        <div className="absolute inset-0 bg-grid-pattern animate-pulse-grid"></div>
      </div>

      {/* Efecto de estrellas/partículas */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-stars-pattern animate-twinkle"></div>
      </div>

      <div className="relative z-10 text-center p-6">
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 100, damping: 10, delay: 0.6 }}
          className="mb-6"
        >
          <GiPizzaSlice className="text-neon-pink text-9xl mx-auto drop-shadow-neon-pink animate-bounce-slow" />
        </motion.div>
        <motion.h2
          className="text-6xl md:text-8xl font-bold text-neon-green mb-4 font-retro leading-tight drop-shadow-neon-green"
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.8 }}
        >
          ¡La Pizza Más Retro!
        </motion.h2>
        <motion.p
          className="text-2xl md:text-3xl text-neon-blue mb-8 drop-shadow-neon-blue"
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
        >
          Sabor clásico, estilo futurista.
        </motion.p>
        <motion.button
          className="bg-gradient-to-r from-neon-pink to-neon-purple text-white font-bold py-4 px-10 rounded-full text-xl uppercase tracking-wider shadow-neon-pink hover:shadow-neon-purple transition-all duration-300 transform hover:scale-105 animate-pulse-button"
          whileHover={{ scale: 1.05, boxShadow: '0 0 20px #FF00FF, 0 0 40px #8A2BE2' }}
          whileTap={{ scale: 0.95 }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
        >
          Ver Menú
        </motion.button>
      </div>
    </section>
  );
};

export default HeroSection;