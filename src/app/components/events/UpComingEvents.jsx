import { motion } from "framer-motion";
import { useState, useRef, useEffect, useCallback } from "react";

import { AnimatePresence } from "framer-motion";
import "./UpComingEvents.css";

export function UpEvents({ chapter }) {
	const [selectedEvent, setSelectedEvent] = useState(null);

	if (chapter.length === 0) return null;

	if (chapter.length === 0) return null;

	const sortedEvents = [...chapter]
		.filter((event) => event["Event Date"])
		.map((event) => ({
			...event,
			parsedDate: new Date(event["Event Date"]),
		}))
		.sort((a, b) => b.parsedDate - a.parsedDate);

	const loopedEvents = [
		sortedEvents[sortedEvents.length - 1],
		...sortedEvents,
		sortedEvents[0],
		sortedEvents[1],
	];

	return (
		<>
			{selectedEvent && (
				<div className="fixed inset-0 z-50 flex h-full w-full items-center justify-center bg-black bg-opacity-50  backdrop-blur-md">
					<div
						className="absolute inset-0"
						onClick={() => setSelectedEvent(null)}
					></div>
					<motion.div
						initial={{ opacity: 0, scale: 0.95 }}
						animate={{ opacity: 1, scale: 1 }}
						transition={{ duration: 0.3 }}
						className="relative z-50 mx-4 max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-lg bg-white p-4 text-center shadow-xl dark:bg-gray-900 sm:p-6"
					>
						<button
							onClick={() => setSelectedEvent(null)}
							className="absolute right-2 top-2 text-2xl font-bold text-gray-500 hover:text-gray-800 dark:hover:text-gray-300 sm:text-3xl"
						>
							×
						</button>

						<div className="flex flex-col items-center gap-4">
							{/* Image */}
							{selectedEvent["Event_pdp"] && (
								<img
									src={selectedEvent["Event_pdp"]}
									alt=""
									className="max-h-[10rem] w-full rounded-md object-cover sm:max-h-[20rem]"
									loading="lazy"
								/>
							)}

							{/* Title */}
							<h2 className="text-center text-2xl font-semibold text-gray-900 dark:text-white sm:text-3xl">
								{selectedEvent["Event Title"]}
							</h2>

							{/* Date and state */}
							<p className="text-sm text-gray-600 dark:text-gray-300 sm:text-base">
								{selectedEvent.parsedDate.toDateString()} – This activity is{" "}
								<span className="font-medium">{selectedEvent.State}</span>
							</p>

							{/* Description */}
							<p className="px-2 text-sm text-gray-700 dark:text-gray-200 sm:px-4 sm:text-base">
								{selectedEvent["desrip"]}
							</p>

							{/* Button */}
							<a
								href={selectedEvent["Event_link"]}
								target="_blank"
								rel="noreferrer"
								className="mt-4 inline-block w-full rounded-lg bg-blue-600 px-6 py-3 font-medium text-white transition hover:bg-blue-700 sm:w-auto"
							>
								View Event
							</a>
						</div>
					</motion.div>
				</div>
			)}

			<SmoothScrollEvents
				onExtend={setSelectedEvent}
				loopedEvents={loopedEvents}
			/>
		</>
	);
}

const SmoothScrollEvents = ({ loopedEvents, onExtend }) => {
	const [currentIndex, setCurrentIndex] = useState(0);
	const [userInteracted, setUserInteracted] = useState(false);
	const userScrollTimeoutRef = useRef(null);

	const goToPrevious = useCallback(() => {
		setCurrentIndex(
			(prev) => (prev - 1 + loopedEvents.length) % loopedEvents.length
		);
		setUserInteracted(true);
		if (userScrollTimeoutRef.current)
			clearTimeout(userScrollTimeoutRef.current);
		userScrollTimeoutRef.current = setTimeout(
			() => setUserInteracted(false),
			2000
		);
	}, [loopedEvents.length]);

	const goToNext = useCallback(() => {
		setCurrentIndex((prev) => (prev + 1) % loopedEvents.length);
		setUserInteracted(true);
		if (userScrollTimeoutRef.current)
			clearTimeout(userScrollTimeoutRef.current);
		userScrollTimeoutRef.current = setTimeout(
			() => setUserInteracted(false),
			2000
		);
	}, [loopedEvents.length]);

	// Auto-play
	useEffect(() => {
		if (userInteracted) return;
		const interval = setInterval(goToNext, 1000);
		return () => clearInterval(interval);
	}, [userInteracted, goToNext]);

	const prevIndex =
		(currentIndex - 1 + loopedEvents.length) % loopedEvents.length;
	const nextIndex = (currentIndex + 1) % loopedEvents.length;

	const displayedEvents = [
		loopedEvents[prevIndex],
		loopedEvents[currentIndex],
		loopedEvents[nextIndex],
	];

	return (
		<div className="flex w-full flex-col items-center py-10">
			<h2 className="mb-6 text-4xl font-bold">Latest Events</h2>

			<div className="group relative flex w-full items-center justify-center">
				{/* Arrows */}
				<button
					onClick={goToPrevious}
					className="absolute left-2 top-1/2 z-20 -translate-y-1/2 transform rounded-full bg-white/80 p-2 shadow-lg backdrop-blur-sm transition-all duration-300 hover:scale-110 hover:bg-white dark:bg-gray-800/80 dark:hover:bg-gray-800 md:opacity-0 md:group-hover:opacity-100"
					aria-label="Previous event"
				>
					<svg
						className="h-6 w-6 text-gray-700 dark:text-gray-300"
						fill="none"
						stroke="currentColor"
						viewBox="0 0 24 24"
					>
						<path
							strokeLinecap="round"
							strokeLinejoin="round"
							strokeWidth={2}
							d="M15 19l-7-7 7-7"
						/>
					</svg>
				</button>

				{/* Right Arrow - visible on mobile/tablet */}
				<button
					onClick={goToNext}
					className="absolute right-2 top-1/2 z-20 -translate-y-1/2 transform rounded-full bg-white/80 p-2 shadow-lg backdrop-blur-sm transition-all duration-300 hover:scale-110 hover:bg-white dark:bg-gray-800/80 dark:hover:bg-gray-800 md:opacity-0 md:group-hover:opacity-100"
					aria-label="Next event"
				>
					<svg
						className="h-6 w-6 text-gray-700 dark:text-gray-300"
						fill="none"
						stroke="currentColor"
						viewBox="0 0 24 24"
					>
						<path
							strokeLinecap="round"
							strokeLinejoin="round"
							strokeWidth={2}
							d="M9 5l7 7-7 7"
						/>
					</svg>
				</button>
				{/* Slides */}
				<div className="relative flex h-[28rem] w-full items-center justify-center overflow-hidden">
					{displayedEvents.map((event, idx) => {
						const isActive = idx === 1;
						// Offset in % of container width
						const offsetX = (idx - 1) * 100; // prev: -100%, center: 0%, next: 100%
						const zIndex = isActive ? 10 : 1;

						return (
							<motion.div
								key={event["Event Title"]}
								drag="x"
								dragConstraints={{ left: 0, right: 0 }}
								onDragEnd={(e, info) => {
									if (info.offset.x < -50) goToNext();
									else if (info.offset.x > 50) goToPrevious();
								}}
								animate={{
									x: `${offsetX}%`,
									scale: isActive ? 1 : 0.8,
									opacity: isActive ? 1 : 0.5,
									zIndex: zIndex,
								}}
								transition={{ duration: 0.5, ease: "easeInOut" }}
								className="absolute flex w-[18rem] cursor-pointer flex-col justify-between rounded-2xl bg-white shadow-lg dark:bg-gray-800 sm:w-[20rem] md:w-[24rem]"
								onClick={() => onExtend(event)}
							>
								<div className="h-60 w-full overflow-hidden rounded-t-2xl">
									<img
										src={event["Event_image"]}
										alt=""
										className="h-full w-full object-cover"
									/>
								</div>
								<div className="p-4 text-center">
									<h3 className="text-lg font-semibold text-gray-900 dark:text-white">
										{event["Event Title"]}
									</h3>
									<p className="text-gray-600 dark:text-gray-300">
										{event.parsedDate?.toDateString()} – {event.State}
									</p>
									<a
										href={event["Event_link"]}
										target="_blank"
										rel="noreferrer"
										className="text-blue-500 underline hover:text-blue-700"
									>
										View Event
									</a>
								</div>
							</motion.div>
						);
					})}
				</div>
			</div>
		</div>
	);
};

export default SmoothScrollEvents;
