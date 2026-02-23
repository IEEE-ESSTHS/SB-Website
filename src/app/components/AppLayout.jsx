import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { motion } from "framer-motion";
import { Link, Outlet, ScrollRestoration, useLocation } from "react-router-dom";
import Footer from "./Footer";
import Navigation from "./Navigation";
import { twMerge } from "tailwind-merge";
import { images } from "../data/memories";
import React, { useEffect, Suspense, useRef, useState } from "react";
import Chatbot from "../components/chatbot/chatbot";

function TeamBuildingMemories() {
	const [imageRotations, setImageRotations] = useState([]);
	const [blurImages, setBlurImages] = useState(false);
	const [showTitle, setShowTitle] = useState(false);

	useEffect(() => {
		// Reduced rotation range from 20 to 8 degrees
		setImageRotations(images.map(() => Math.random() * 12 - 6));

		// Start blur after 3s
		const blurTimer = setTimeout(() => {
			setBlurImages(true);
		}, 2000);

		// Show title after 4.5s
		const titleTimer = setTimeout(() => {
			setShowTitle(true);
		}, 2000);

		return () => {
			clearTimeout(blurTimer);
			clearTimeout(titleTimer);
		};
	}, []);

	return (
		<div className="relative flex h-screen flex-col items-center justify-center">
			{showTitle && (
				<motion.h1
					initial={{ opacity: 0 }}
					animate={{ opacity: 1 }}
					transition={{ duration: 0.5 }}
					className="z-10 px-4 text-center text-6xl font-extrabold text-blue-700 sm:text-6xl md:text-6xl lg:text-8xl"
				>
					<motion.span
						initial={{ clipPath: "inset(0% 100% 0% 0%)" }}
						animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
						transition={{ duration: 0.5, ease: "easeInOut" }}
						className="inline-block"
					>
						Welcome to
						<br /> IEEE ESSTHS SB
					</motion.span>
				</motion.h1>
			)}
		</div>
	);
}

export default function AppLayout({ children }) {
	const { pathname } = useLocation();
	const [showMemories, setShowMemories] = useState(true);
	useEffect(() => {
		const timer = setTimeout(() => {
			setShowMemories(false);
		}, 3000); // Show for 3 seconds

		return () => clearTimeout(timer); // Cleanup the timer on unmount
	}, []);
	return (
		<>
			{/* Chatbot with animation */}
			{/* <motion.div
				initial="initial"
				animate="in"
				variants={pageVariants}
				transition={pageTransition}
			>
				<Chatbot />
			</motion.div> */}
			{showMemories ? (
				<TeamBuildingMemories />
			) : (
				<div >
					<div>
						<Navigation />

						<main >
							{/* Animated page content */}
							<Chatbot />
							{children}

							<Outlet />
						</main>

						<Footer />
					</div>

					<ScrollRestoration />

					<ReactQueryDevtools initialIsOpen={false} />
				</div>
			)}
		</>
	);
}
