import React from 'react';
import { motion } from 'framer-motion';
import { FaPhoneAlt, FaMapMarkerAlt, FaEnvelope } from 'react-icons/fa';

const ContactSection = () => {
  return (
    <section id="contact" className="py-20 bg-black bg-opacity-80 backdrop-blur-md shadow-inner-neon-blue">
      <div className="container mx-auto px-6 text-center">
        <motion.h2
          className="text-5xl md:text-6xl font-bold text-neon-blue mb-12 font-retro drop-shadow-neon-blue"
          initial={{ y: -50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          Contáctanos
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-12">
          <motion.div
            className="bg-gray-900 bg-opacity-70 border border-neon-pink rounded-2xl p-8 shadow-neon-pink-sm"
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <FaPhoneAlt className="text-neon-pink text-5xl mx-auto mb-4 drop-shadow-neon-pink" />
            <h3 className="text-2xl font-bold text-neon-pink mb-2 font-retro">Teléfono</h3>
            <p className="text-gray-300 text-lg">+1 (555) PIZZA86</p>
          </motion.div>
          <motion.div
            className="bg-gray-900 bg-opacity-70 border border-neon-green rounded-2xl p-8 shadow-neon-green-sm"
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <FaMapMarkerAlt className="text-neon-green text-5xl mx-auto mb-4 drop-shadow-neon-green" />
            <h3 className="text-2xl font-bold text-neon-green mb-2 font-retro">Dirección</h3>
            <p className="text-gray-300 text-lg">Calle Arcade 1986, Ciudad Neón</p>
          </motion.div>
          <motion.div
            className="bg-gray-900 bg-opacity-70 border border-neon-blue rounded-2xl p-8 shadow-neon-blue-sm"
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <FaEnvelope className="text-neon-blue text-5xl mx-auto mb-4 drop-shadow-neon-blue" />
            <h3 className="text-2xl font-bold text-neon-blue mb-2 font-retro">Email</h3>
            <p className="text-gray-300 text-lg">info@pizzaretro.com</p>
          </motion.div>
        </div>

        <motion.form
          className="max-w-2xl mx-auto bg-gray-900 bg-opacity-70 border border-neon-purple rounded-2xl p-8 shadow-neon-purple-lg"
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <div className="mb-6">
            <input
              type="text"
              placeholder="Tu Nombre"
              className="w-full p-4 bg-gray-800 border border-neon-pink rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-neon-pink shadow-inner-neon-pink"
            />
          </div>
          <div className="mb-6">
            <input
              type="email"
              placeholder="Tu Email"
              className="w-full p-4 bg-gray-800 border border-neon-green rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-neon-green shadow-inner-neon-green"
            />
          </div>
          <div className="mb-6">
            <textarea
              placeholder="Tu Mensaje"
              rows="5"
              className="w-full p-4 bg-gray-800 border border-neon-blue rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-neon-blue shadow-inner-neon-blue"
            ></textarea>
          </div>
          <motion.button
            type="submit"
            className="bg-gradient-to-r from-neon-purple to-neon-pink text-white font-bold py-4 px-10 rounded-full text-xl uppercase tracking-wider shadow-neon-purple hover:shadow-neon-pink transition-all duration-300 transform hover:scale-105 animate-pulse-button"
            whileHover={{ scale: 1.05, boxShadow: '0 0 20px #8A2BE2, 0 0 40px #FF00FF' }}
            whileTap={{ scale: 0.95 }}
          >
            Enviar Mensaje
          </motion.button>
        </motion.form>
      </div>
    </section>
  );
};

export default ContactSection;