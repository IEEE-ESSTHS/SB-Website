import { useEffect } from "react";

import { AwardsMap } from "../components/awardsmap/Awardmap";
import { awardsData } from "../data/awards";
import { Link } from "react-router-dom";

import { useParams } from "react-router-dom";

export default function AwardsMapPage() {
	const { chapterSlug } = useParams();
	useEffect(() => {
		const faviconMap = {
			"/": "/favicon-32x32.png",
			"/cs": "/assets/chaptericon/cs.png",
			"/wie": "/assets/chaptericon/wie_icons.png",
			"/aess": "/aessold.png",
			"/ras": "/assets/chaptericon/icon_ras.png",
			"/iip": "/assets/chaptericon/iip.png",
			"/sight": "/assets/chaptericon/sight.png",
		};
		console.log("chapterSlug", chapterSlug);

		const favicon = document.querySelector("link[rel='icon']");
		if (favicon) {
			favicon.href = faviconMap[chapterSlug] || "/favicon-32x32.png"; // Default favicon
		}
	}, [chapterSlug]);
	return (
		<div className="py-8 md:py-20">
			<div className="py-10 sm:py-12">
				<div className="col-span-12 mx-4 px-4 py-10 sm:mx-5 sm:px-6 sm:py-12 md:px-8">
					<div className="px-4 sm:px-6 md:px-8 lg:px-16">
						<h1 className="mb-4 text-center text-2xl font-bold tracking-tight sm:text-3xl lg:mb-7 lg:text-start lg:text-5xl lg:font-extrabold lg:leading-none">
							About IEEE ESSTHS Student Branch.
						</h1>
						<h1 className="mb-6 text-center text-sm font-normal sm:text-base lg:mb-7 lg:text-start lg:text-xl">
							IEEE ESSTHS Student Branch, founded in 2020, is home to more than
							280 members, making it the largest Student Branch in Sousse, and
							7th in Tunisia Section. It encompasses 5 Technical Chapters: AESS,
							CS, IAS, PES, RAS, IES, and 2 Affinity Groups: SIGHT & WIE. We
							have had the honor of receiving more than 12 worldwide IEEE Awards
							across all fields through the dedication and commitment of each of
							our members.
							<br />
							Our mission is to empower Tunisian students with practical
							technical skills and real-world experience through collaborative
							open-source projects and humanitarian technology initiatives.
						</h1>
						<div className="flex justify-center lg:justify-start">
							<Link
								to={"https://www.facebook.com/essthsieee/"}
								target="_blank"
								rel="noreferrer"
								className="inline-flex min-w-[120px] items-center justify-center rounded-full border-2 border-gray-600 px-6 py-2 text-sm font-medium transition hover:border-gray-900 focus:outline-none focus:ring-4 focus:ring-blue-300 dark:border-gray-400 dark:bg-black dark:hover:bg-white dark:hover:bg-opacity-20 dark:focus:ring-blue-800"
							>
								<span>Learn more about ESSTHS</span>
							</Link>
						</div>
					</div>
				</div>
			</div>

			<AwardsMap awards={awardsData} />
		</div>
	);
}
