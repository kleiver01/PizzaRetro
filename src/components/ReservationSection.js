import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaCalendarAlt, FaUsers, FaClock } from 'react-icons/fa';

const ReservationSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    date: '',
    time: '',
    guests: 1,
    message: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevData => ({
      ...prevData,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Aquí iría la lógica para enviar la reserva a un backend
    console.log('Datos de la reserva:', formData);
    alert('¡Reserva enviada! Te contactaremos pronto para confirmar. ¡Prepárate para la pizza retro!');
    setFormData({
      name: '',
      email: '',
      date: '',
      time: '',
      guests: 1,
      message: ''
    });
  };

  return (
    <section id="reservations" className="py-20 bg-gradient-to-br from-black via-purple-900 to-black">
      <div className="container mx-auto px-6 text-center">
        <motion.h2
          className="text-5xl md:text-6xl font-bold text-neon-pink mb-12 font-retro drop-shadow-neon-pink"
          initial={{ y: -50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          ¡Reserva Tu Mesa Retro!
        </motion.h2>

        <motion.form
          onSubmit={handleSubmit}
          className="max-w-3xl mx-auto bg-gray-900 bg-opacity-70 border border-neon-green rounded-2xl p-8 shadow-neon-green-lg"
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <label htmlFor="name" className="block text-left text-neon-blue text-lg font-bold mb-2 font-retro">Nombre:</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Tu Nombre Completo"
                required
                className="w-full p-4 bg-gray-800 border border-neon-pink rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-neon-pink shadow-inner-neon-pink"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-left text-neon-blue text-lg font-bold mb-2 font-retro">Email:</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="tu@email.com"
                required
                className="w-full p-4 bg-gray-800 border border-neon-green rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-neon-green shadow-inner-neon-green"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            <div>
              <label htmlFor="date" className="block text-left text-neon-blue text-lg font-bold mb-2 font-retro">Fecha:</label>
              <div className="relative">
                <input
                  type="date"
                  id="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  required
                  className="w-full p-4 bg-gray-800 border border-neon-blue rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-neon-blue shadow-inner-neon-blue"
                />
                <FaCalendarAlt className="absolute right-4 top-1/2 transform -translate-y-1/2 text-neon-blue" />
              </div>
            </div>
            <div>
              <label htmlFor="time" className="block text-left text-neon-blue text-lg font-bold mb-2 font-retro">Hora:</label>
              <div className="relative">
                <input
                  type="time"
                  id="time"
                  name="time"
                  value={formData.time}
                  onChange={handleChange}
                  required
                  className="w-full p-4 bg-gray-800 border border-neon-pink rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-neon-pink shadow-inner-neon-pink"
                />
                <FaClock className="absolute right-4 top-1/2 transform -translate-y-1/2 text-neon-pink" />
              </div>
            </div>
            <div>
              <label htmlFor="guests" className="block text-left text-neon-blue text-lg font-bold mb-2 font-retro">Comensales:</label>
              <div className="relative">
                <input
                  type="number"
                  id="guests"
                  name="guests"
                  value={formData.guests}
                  onChange={handleChange}
                  min="1"
                  required
                  className="w-full p-4 bg-gray-800 border border-neon-green rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-neon-green shadow-inner-neon-green"
                />
                <FaUsers className="absolute right-4 top-1/2 transform -translate-y-1/2 text-neon-green" />
              </div>
            </div>
          </div>

          <div className="mb-6">
            <label htmlFor="message" className="block text-left text-neon-blue text-lg font-bold mb-2 font-retro">Mensaje (opcional):</label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              rows="4"
              placeholder="¿Alguna petición especial o alergia?"
              className="w-full p-4 bg-gray-800 border border-neon-purple rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-neon-purple shadow-inner-neon-purple"
            ></textarea>
          </div>

          <motion.button
            type="submit"
            className="bg-gradient-to-r from-neon-purple to-neon-pink text-white font-bold py-4 px-10 rounded-full text-xl uppercase tracking-wider shadow-neon-purple hover:shadow-neon-pink transition-all duration-300 transform hover:scale-105 animate-pulse-button"
            whileHover={{ scale: 1.05, boxShadow: '0 0 20px #8A2BE2, 0 0 40px #FF00FF' }}
            whileTap={{ scale: 0.95 }}
          >
            Confirmar Reserva
          </motion.button>
        </motion.form>
      </div>
    </section>
  );
};

export default ReservationSection;