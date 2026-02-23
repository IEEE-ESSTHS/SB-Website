import { motion } from "framer-motion";
import { useState, useRef, useEffect, useCallback } from "react";
import "../components/events/UpComingEvents.css";

const ActivitySB = ({ chapter }) => {
	return (
		<>
			<div className="p-5 sm:p-10 md:p-20 lg:p-20">
				<div className="m-6 text-left sm:m-8 md:m-8 md:text-left  lg:m-8">
					<h2 className="text-2xl font-bold sm:text-3xl lg:text-4xl">
						Our Activities
					</h2>
				</div>

				<div className="container mx-auto ">
					<Events chapter={chapter} />
				</div>
			</div>
		</>
	);
};

export default ActivitySB;

const Events = ({ chapter }) => {
	const [selectedEvent, setSelectedEvent] = useState(null);

	if (chapter.length === 0) return null;
	console.log("events", chapter);
	const sortedEvents = [...chapter]
		.filter((event) => event["Event Date"])
		.map((event) => ({
			...event,
			parsedDate: new Date(event["Event Date"]),
		}))
		.sort((a, b) => b.parsedDate - a.parsedDate);

	const loopedEvents =
		sortedEvents && sortedEvents.length >= 2
			? [
					sortedEvents[sortedEvents.length - 1],
					...sortedEvents,
					sortedEvents[0],
					sortedEvents[1],
			  ]
			: sortedEvents || [];

	return (
		<>
			<div className="grid grid-cols-2 justify-items-center gap-4 px-2 sm:grid-cols-2 sm:gap-4 sm:px-0 md:grid-cols-3 md:gap-8 xl:grid-cols-4">
				{sortedEvents.map((event, idx) => (
					<div
						key={event["Event Title"] + idx}
						className="w-full max-w-xs transform overflow-hidden rounded-md bg-white shadow-md transition hover:scale-105 dark:bg-gray-800"
					>
						<div className="aspect-[4/3] w-full overflow-hidden">
							<img
								src={event["Event_image"]}
								alt=""
								className="h-full w-full object-cover"
							/>
						</div>
						<div className="space-y-3 p-2 sm:p-2 md:p-6">
							<h3 className="text-xs font-semibold text-gray-900  dark:text-white sm:text-xs  md:text-wrap md:text-sm lg:text-lg">
								{event["Event Title"]}
							</h3>
							<p className="text-xs text-gray-600 dark:text-gray-300 sm:text-sm">
								{event.parsedDate?.toDateString()} – This activity is{" "}
								{event.State}
							</p>
							<p className="text-xs text-gray-600 dark:text-gray-300 sm:text-sm">
								{event["desrip"]?.slice(0, 50)}
								{event["desrip"]?.length > 50 && "..."}
							</p>
							<a
								href={event["Event_link"]}
								target="_blank"
								rel="noreferrer"
								className="text-xs text-blue-500 underline hover:text-blue-700 sm:text-sm"
							>
								View Event
							</a>
						</div>
					</div>
				))}
			</div>
		</>
	);
};
