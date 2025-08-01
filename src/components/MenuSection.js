import React from 'react';
import { motion } from 'framer-motion';
import { GiFullPizza, GiChiliPepper, GiMushroom, GiOlive } from 'react-icons/gi';

const pizzas = [
	{
		name: "La Clásica '86",
		description: "Tomate, mozzarella, y el toque secreto de la abuela. ¡Un viaje en el tiempo!",
		price: "15.99",
		icon: GiFullPizza, // Cambiado aquí
		color: "text-neon-pink"
	},
	{
		name: "Neón Picante",
		description: "Pepperoni, jalapeños y un chorro de salsa picante que te hará bailar.",
		price: "17.50",
		icon: GiChiliPepper,
		color: "text-neon-red"
	},
	{
		name: "Bosque Encantado",
		description: "Champiñones frescos, trufa y un toque de magia. ¡Para los amantes de la naturaleza!",
		price: "16.75",
		icon: GiMushroom,
		color: "text-neon-green"
	},
	{
		name: "Onda Mediterránea",
		description: "Aceitunas, pimientos, cebolla morada y queso feta. ¡Sabor a verano eterno!",
		price: "16.25",
		icon: GiOlive,
		color: "text-neon-blue"
	}
];

const MenuSection = () => {
	const handleViewFullMenu = () => {
		// Desplazarse a la sección del menú completo
		document.getElementById('full-menu').scrollIntoView({ behavior: 'smooth' });
	};

	return (
		<section id="menu" className="py-20 bg-black bg-opacity-80 backdrop-blur-md shadow-inner-neon-purple">
			<div className="container mx-auto px-6 text-center">
				<motion.h2
					className="text-5xl md:text-6xl font-bold text-neon-green mb-12 font-retro drop-shadow-neon-green"
					initial={{ y: -50, opacity: 0 }}
					whileInView={{ y: 0, opacity: 1 }}
					viewport={{ once: true }}
					transition={{ duration: 0.8 }}
				>
					Nuestro Menú Estelar
				</motion.h2>

				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
					{pizzas.map((pizza, index) => {
						const IconComponent = pizza.icon;
						return (
							<motion.div
								key={index}
								className="bg-gray-900 bg-opacity-70 border border-neon-blue rounded-2xl p-8 shadow-neon-blue-sm hover:shadow-neon-pink-lg transition-all duration-300 transform hover:-translate-y-2"
								initial={{ scale: 0.8, opacity: 0 }}
								whileInView={{ scale: 1, opacity: 1 }}
								viewport={{ once: true }}
								transition={{ delay: index * 0.1, duration: 0.6 }}
							>
								{IconComponent && <IconComponent className={`${pizza.color} text-6xl mx-auto mb-4 drop-shadow-neon-pink`} />}
								{!IconComponent && <div className="text-gray-500 text-6xl mx-auto mb-4">?</div>}
								<h3 className="text-3xl font-bold text-neon-pink mb-3 font-retro drop-shadow-neon-pink">
									{pizza.name}
								</h3>
								<p className="text-gray-300 text-lg mb-4">{pizza.description}</p>
								<span className="text-neon-green text-4xl font-bold font-retro drop-shadow-neon-green">
									${pizza.price}
								</span>
							</motion.div>
						);
					})}
				</div>

				<motion.button
					onClick={handleViewFullMenu} // Agrega el manejador de clic
					className="mt-16 bg-gradient-to-r from-neon-blue to-neon-green text-white font-bold py-4 px-10 rounded-full text-xl uppercase tracking-wider shadow-neon-blue hover:shadow-neon-green transition-all duration-300 transform hover:scale-105 animate-pulse-button"
					whileHover={{ scale: 1.05, boxShadow: '0 0 20px #00FFFF, 0 0 40px #00FF00' }}
					whileTap={{ scale: 0.95 }}
					initial={{ opacity: 0 }}
					whileInView={{ opacity: 1 }}
					viewport={{ once: true }}
					transition={{ delay: 0.5, duration: 0.8 }}
				>
					Ver Menú Completo
				</motion.button>
			</div>
		</section>
	);
};

export default MenuSection;