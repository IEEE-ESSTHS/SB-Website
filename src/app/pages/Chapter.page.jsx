import { useNavigate, useParams } from "react-router-dom";

import { motion } from "framer-motion";
import { Chapter, Events, EventsPast } from "../components/Chapter";

import "./Chatpter.css";
import { chapters } from "../data/chatpers";
import { useEffect } from "react";

export default function ChapterPage() {
	const { chapterSlug } = useParams();
	const currentChapter = chapters.find((s) => s.slug === chapterSlug);
	useEffect(() => {
		const faviconMap = {
			"*": "/favicon-32x32.png",
			"cs": "/assets/chaptericon/cs.png",
			"wie": "/assets/chaptericon/wieicons.png",
			"aess": "/assets/chaptericon/aess.png",
			"ras": "/assets/chaptericon/iconras.png",
			"iip": "/assets/chaptericon/iip.jpg",
			"sight": "/assets/chaptericon/sight.png",
		};
		console.log("chapterSlug", chapterSlug);
		const currentChaptericon = chapters.find((s) => s.slug === chapterSlug);
		const favicon = document.querySelector("link[rel='icon']");
		if (favicon && currentChaptericon) {
			favicon.href = faviconMap[chapterSlug]; // Default favicon
		} else if (chapterSlug === "undefined") {
			favicon.href = faviconMap[0];
		}
	}, [chapterSlug]);
	const navigate = useNavigate();

	if (!currentChapter) {
		return navigate("/");
	}

	return (
		<div className="py-40">
			<motion.div
				className="mt-5 flex h-[26vh] items-center justify-center gap-1 px-4 text-white sm:h-[30vh] md:h-[30vh]"
				style={{
					background: `linear-gradient(20deg, ${currentChapter.color}, ${currentChapter.variantcolor})`,
					backgroundSize: "200% 200%",
				}}
				initial={{ opacity: 1, scale: 1 }}
				animate={{
					opacity: 1,
					scale: 1,
					backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
				}}
				transition={{
					duration: 2,
					ease: "linear",
					repeat: Infinity,
				}}
			>
				<div className="flex  h-[150%] w-[30%] justify-center">
					<img
						fetchpriority="high"
						src={currentChapter.momos}
						alt=""
						className="z-10 h-full w-full object-contain sm:w-[120px] md:w-[200px]"
					/>
				</div>

				<div className="flex w-[50%] items-center justify-start ">
					<motion.h2
						className="text-left  text-2xl font-bold leading-tight text-white sm:text-xl md:text-3xl lg:text-6xl"
						initial={{ y: -10, opacity: 0 }}
						animate={{ y: 0, opacity: 1 }}
						transition={{ duration: 0.5, delay: 0.3 }}
					>
						{currentChapter.name}
					</motion.h2>
				</div>
			</motion.div>

			<div className="lg:py-t-20 sm:py-t-5 m-7 sm:px-10 lg:px-20">
				<motion.div
					className="font-demi py-10 text-left text-black dark:text-white sm:text-lg md:text-xl lg:text-2xl"
					initial={{ y: -10, opacity: 0 }}
					animate={{ y: 0, opacity: 1 }}
					transition={{ duration: 0.5, delay: 0.3 }}
				>
					{currentChapter.descpt}
				</motion.div>
				{/* <div className="flex items-center justify-center">
				<img
					className="mb-8 rounded-2xl object-cover shadow-lg md:h-[42rem]"
					src={currentChapter.excom_image}
					alt=""
				/>
			</div> */}
				<Chapter chapter={currentChapter} />
			</div>
			<Events chapter={currentChapter} />
			{/* <div  className="m-7 lg:px-20 sm:px-10 lg:py-20 sm:py-5">

		
	<EventsPast chapter={currentChapter} />
</div> */}

			{/* <div className="mb-12">
				<ExCom />
			</div>
			<div>
				<Chairs />
			</div> */}
		</div>
	);
}
