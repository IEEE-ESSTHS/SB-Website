import { useState } from "react";
import { motion } from "framer-motion";

export function AwardsMap({ awards }) {
	const [showAll, setShowAll] = useState(false);
	const visibleAwards = showAll ? awards : awards.slice(0, 3);

	const sortedAwards = [...awards]
		.filter((event) => event.date)
		.map((event) => ({ ...event, parsedDate: new Date(event.date) }))
		.sort((a, b) => b.parsedDate - a.parsedDate);

	return (
		<div className="min-h-screen from-gray-50 to-white dark:from-gray-900 dark:to-gray-800 py-12 md:py-20">
			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
				{/* Timeline Container */}
				<div className="relative">
					{/* Vertical Roadmap Line */}
					<div className="absolute left-4 md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-2.5 rounded-full bg-gradient-to-b from-blue-500 via-blue-400 to-white opacity-90 dark:from-blue-700 dark:via-blue-500 dark:to-gray-800 shadow-md"></div>

					{/* Awards */}
					<div className="space-y-16 md:space-y-20">
						{visibleAwards.map((award, index) => {
							const isLeft = index % 2 === 0;
							return (
								<motion.div
									key={index}
									initial={{ opacity: 0, y: 50 }}
									whileInView={{ opacity: 1, y: 0 }}
									viewport={{ once: true, margin: "-100px" }}
									transition={{ duration: 0.5, delay: index * 0.1 }}
									className={`relative flex flex-col md:flex-row w-full ${
										isLeft ? 'md:justify-start' : 'md:justify-end'
									}`}
								>
									{/* Timeline Dot */}
									<div className="absolute left-4 md:left-1/2 md:-translate-x-1/2 top-6 md:top-1/2 md:-translate-y-1/2 z-10">
										<div className="relative">
											<div className="h-7 w-7 md:h-9 md:w-9 rounded-full bg-blue-500 shadow-lg shadow-blue-500/30"></div>
											<div className="absolute inset-0 animate-ping rounded-full bg-blue-400 opacity-20"></div>
										</div>
									</div>

									{/* Image Card */}
									<div
										className={`w-full sm:w-96 md:w-[28rem] mt-6 md:mt-0 ${
											isLeft ? 'md:mr-6 md:pr-6' : 'md:ml-6 md:pl-6'
										}`}
									>
										<div className="group relative rounded-3xl overflow-hidden shadow-2xl border-2 border-blue-300 dark:border-blue-500 transition-transform hover:scale-105 duration-300">
											<img
												src={award.urlimage}
												alt={award.name}
												className="w-full h-auto object-contain rounded-3xl"
											/>
											{/* Gloss Hover Effect */}
											<div className="absolute inset-0 bg-gradient-to-t from-white/30 to-transparent opacity-0 group-hover:opacity-40 transition-opacity duration-300 rounded-3xl pointer-events-none"></div>
										</div>
									</div>
								</motion.div>
							);
						})}
					</div>
				</div>

				{/* See More Button */}
				{!showAll && awards.length > 3 && (
					<motion.div
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						transition={{ delay: 0.5 }}
						className="text-center mt-20 md:mt-24"
					>
						<button
							onClick={() => setShowAll(true)}
							className="group relative inline-flex items-center gap-3 px-8 py-4 text-lg font-medium text-white bg-gradient-to-r from-blue-600 to-blue-400 rounded-full hover:from-blue-700 hover:to-blue-500 focus:outline-none focus:ring-4 focus:ring-blue-300 dark:focus:ring-blue-800 transition-all duration-300 shadow-lg hover:shadow-xl"
						>
							Show More Awards
							<svg
								className="w-5 h-5 group-hover:translate-y-1 transition-transform"
								fill="none"
								stroke="currentColor"
								viewBox="0 0 24 24"
							>
								<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
							</svg>
						</button>
						<p className="text-gray-500 dark:text-gray-400 text-sm mt-4">
							Showing {Math.min(3, awards.length)} of {awards.length} awards
						</p>
					</motion.div>
				)}
			</div>
		</div>
	);
}
