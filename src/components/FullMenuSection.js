import React from 'react';
import { motion } from 'framer-motion';
import { GiFullPizza, GiChiliPepper, GiMushroom, GiOlive, GiDrinkMe, GiIceCreamCone, GiBeerBottle } from 'react-icons/gi';

const fullMenu = [
	{
		category: 'Pizzas Clásicas',
		items: [
			{
				name: 'La Clásica \'86',
				description:
					'Tomate, mozzarella, y el toque secreto de la abuela. ¡Un viaje en el tiempo!',
				price: '15.99',
				icon: GiFullPizza,
				color: 'text-neon-pink',
			},
			{
				name: 'Neón Picante',
				description:
					'Pepperoni, jalapeños y un chorro de salsa picante que te hará bailar.',
				price: '17.5',
				icon: GiChiliPepper,
				color: 'text-neon-red',
			},
			{
				name: 'Bosque Encantado',
				description:
					'Champiñones frescos, trufa y un toque de magia. ¡Para los amantes de la naturaleza!',
				price: '16.75',
				icon: GiMushroom,
				color: 'text-neon-green',
			},
			{
				name: 'Onda Mediterránea',
				description:
					'Aceitunas, pimientos, cebolla morada y queso feta. ¡Sabor a verano eterno!',
				price: '16.25',
				icon: GiOlive,
				color: 'text-neon-blue',
			},
			{
				name: 'Cuatro Quesos Synth',
				description:
					'Una sinfonía de quesos: mozzarella, provolone, gorgonzola y parmesano.',
				price: '18',
				icon: GiFullPizza,
				color: 'text-neon-purple',
			},
			{
				name: 'Barbacoa Retro',
				description:
					'Pollo a la barbacoa, cebolla roja y cilantro fresco. ¡Un clásico reinventado!',
				price: '17.99',
				icon: GiFullPizza,
				color: 'text-neon-red',
			},
		],
	},
	{
		category: 'Bebidas Arcade',
		items: [
			{
				name: 'Soda Glitch',
				description: 'Refrescos variados para acompañar tu pizza.',
				price: '3',
				icon: GiDrinkMe,
				color: 'text-neon-blue',
			},
			{
				name: 'Cerveza Pixel',
				description: 'Selección de cervezas nacionales e importadas.',
				price: '5.5',
				icon: GiBeerBottle,
				color: 'text-neon-green',
			},
		],
	},
	{
		category: 'Postres de Fin de Nivel',
		items: [
			{
				name: 'Helado de Neón',
				description:
					'Helado artesanal con sabores que brillan en la oscuridad.',
				price: '6.5',
				icon: GiIceCreamCone,
				color: 'text-neon-pink',
			},
		],
	},
];

const FullMenuSection = () => {
	return (
		<section
			id="full-menu"
			className="py-20 bg-black bg-opacity-80 backdrop-blur-md shadow-inner-neon-purple"
		>
			<div className="container mx-auto px-6 text-center">
				<motion.h2
					className="text-5xl md:text-6xl font-bold text-neon-green mb-12 font-retro drop-shadow-neon-green"
					initial={{ y: -50, opacity: 0 }}
					whileInView={{ y: 0, opacity: 1 }}
					viewport={{ once: true }}
					transition={{ duration: 0.8 }}
				>
					Mené Completo: ¡Todos los Niveles!
				</motion.h2>

				{fullMenu.map((category, catIndex) => (
					<motion.div
						key={catIndex}
						className="mb-16"
						initial={{ opacity: 0, y: 50 }}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true, amount: 0.3 }}
						transition={{ delay: catIndex * 0.2, duration: 0.8 }}
					>
						<h3 className="text-4xl font-bold text-neon-pink mb-8 font-retro drop-shadow-neon-pink">
							{category.category}
						</h3>
						<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
							{category.items.map((item, itemIndex) => {
								const IconComponent = item.icon;
								return (
									<motion.div
										key={itemIndex}
										className="bg-gray-900 bg-opacity-70 border border-neon-blue rounded-2xl p-8 shadow-neon-blue-sm hover:shadow-neon-pink-lg transition-all duration-300 transform hover:-translate-y-2"
										initial={{ scale: 0.8, opacity: 0 }}
										whileInView={{ scale: 1, opacity: 1 }}
										viewport={{ once: true }}
										transition={{ delay: itemIndex * 0.05, duration: 0.6 }}
									>
										{IconComponent && (
											<IconComponent
												className={`${
													item.color
												} text-6xl mx-auto mb-4 drop-shadow-neon-pink`}
											/>
										)}
										{!IconComponent && (
											<div className="text-gray-500 text-6xl mx-auto mb-4">
												?
											</div>
										)}
										<h4 className="text-3xl font-bold text-neon-pink mb-3 font-retro drop-shadow-neon-pink">
											{item.name}
										</h4>
										<p className="text-gray-300 text-lg mb-4">
											{item.description}
										</p>
										<span className="text-neon-green text-4xl font-bold font-retro drop-shadow-neon-green">
											${item.price}
										</span>
									</motion.div>
								);
							})}
						</div>
					</motion.div>
				))}
			</div>
		</section>
	);
};

export default FullMenuSection;