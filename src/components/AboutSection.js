import React from 'react';
import { motion } from 'framer-motion';
import { FaPizzaSlice, FaHistory, FaStar } from 'react-icons/fa';

const AboutSection = () => {
  return (
    <section id="about" className="py-20 bg-gradient-to-br from-black via-purple-900 to-black">
      <div className="container mx-auto px-6 text-center">
        <motion.h2
          className="text-5xl md:text-6xl font-bold text-neon-pink mb-12 font-retro drop-shadow-neon-pink"
          initial={{ y: -50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          Nuestra Historia Retro
        </motion.h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            className="text-left bg-gray-900 bg-opacity-70 border border-neon-green rounded-2xl p-8 shadow-neon-green-sm"
            initial={{ x: -100, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <p className="text-gray-200 text-lg leading-relaxed mb-6">
              En <span className="text-neon-green font-bold">PizzaRetro</span>, no solo hacemos pizzas, ¡creamos experiencias! Fundada en el corazón de los 80, nuestra misión siempre ha sido traer el sabor auténtico de la pizza artesanal con un toque de la vibrante cultura de esa década.
            </p>
            <p className="text-gray-200 text-lg leading-relaxed mb-6">
              Cada pizza es una obra de arte, preparada con ingredientes frescos y la pasión de nuestros maestros pizzeros. Desde la masa crujiente hasta el queso derretido, cada bocado te transportará a una época de arcade, música synth-pop y neones brillantes.
            </p>
            <p className="text-gray-200 text-lg leading-relaxed">
              Ven y descubre por qué somos la pizzería más <span className="text-neon-pink font-bold">retro</span> y deliciosa de la ciudad. ¡Te esperamos para un viaje culinario inolvidable!
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              className="flex flex-col items-center bg-gray-900 bg-opacity-70 border border-neon-blue rounded-2xl p-6 shadow-neon-blue-sm"
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <FaPizzaSlice className="text-neon-blue text-5xl mb-4 drop-shadow-neon-blue" />
              <h3 className="text-xl font-bold text-neon-blue mb-2 font-retro">Sabor Auténtico</h3>
              <p className="text-gray-400 text-center">Recetas originales de los 80.</p>
            </motion.div>
            <motion.div
              className="flex flex-col items-center bg-gray-900 bg-opacity-70 border border-neon-pink rounded-2xl p-6 shadow-neon-pink-sm"
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              <FaHistory className="text-neon-pink text-5xl mb-4 drop-shadow-neon-pink" />
              <h3 className="text-xl font-bold text-neon-pink mb-2 font-retro">Décadas de Experiencia</h3>
              <p className="text-gray-400 text-center">Desde 1986, perfeccionando el arte.</p>
            </motion.div>
            <motion.div
              className="flex flex-col items-center bg-gray-900 bg-opacity-70 border border-neon-green rounded-2xl p-6 shadow-neon-green-sm"
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.8 }}
            >
              <FaStar className="text-neon-green text-5xl mb-4 drop-shadow-neon-green" />
              <h3 className="text-xl font-bold text-neon-green mb-2 font-retro">Calidad Premium</h3>
              <p className="text-gray-400 text-center">Ingredientes frescos y locales.</p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;