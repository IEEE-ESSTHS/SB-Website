import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import Chairs from "../components/Chairs";
import ExCom from "../components/ExCom";
import { EventSb } from "../components/events/Events";
import { events } from "../data/events";
import "./Homepage.css";
import { UpEvents } from "../components/events/UpComingEvents";
import { upevents } from "../data/upcomingevents";
import { useParams } from "react-router-dom";

export default function HomePage() {
	const { chapterSlug } = useParams();

	useEffect(() => {
		const faviconMap = {
			"*": "/favicon-32x32.png",
			"/cs": "/assets/chaptericon/cs.png",
			"/wie": "/assets/chaptericon/wie_icons.png",
			"/aess": "/assets/chaptericon/aessold.png",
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
	const AnimatedCounter = ({ value, duration = 2000 }) => {
		const [count, setCount] = useState(0);
		const [highlight, setHighlight] = useState(false);

		useEffect(() => {
			let start = null;
			const step = (timestamp) => {
				if (!start) start = timestamp;
				const progress = timestamp - start;
				const progressRatio = Math.min(progress / duration, 1);
				const currentValue = Math.floor(progressRatio * value);
				setCount(currentValue);
				if (progress < duration) {
					requestAnimationFrame(step);
				} else {
					setCount(value);
					// Trigger the highlight for a smooth font size transition
					setHighlight(true);
					setTimeout(() => {
						setHighlight(false);
					}, 1000);
				}
			};

			requestAnimationFrame(step);
		}, [value, duration]);

		return (
			<span className={` ${highlight ? " animate-gradient highlight" : ""}`}>
				{count}
			</span>
		);
	};
	const ScrollReveal = ({ children }) => {
		const ref = useRef(null);

		useEffect(() => {
			const observer = new IntersectionObserver(
				(entries) => {
					entries.forEach((entry) => {
						if (entry.isIntersecting) {
							entry.target.classList.add("fade-in");
						} else {
							entry.target.classList.remove("fade-in");
						}
					});
				},
				{ threshold: 0.3 } // adjust threshold as needed
			);

			if (ref.current) {
				observer.observe(ref.current);
			}

			return () => {
				if (ref.current) {
					observer.unobserve(ref.current);
				}
			};
		}, []);

		return (
			<div
				ref={ref}
				className="translate-y-5 opacity-0 transition-all duration-700 ease-in-out "
			>
				{children}
			</div>
		);
	};
	return (
		<div className="h-full">
			<header className="background align-center flex h-[40rem] flex-col items-center justify-center sm:h-[30rem] md:h-[40rem] xl:h-[43rem]">
				<div className="background align-center flex h-[10rem] flex-col items-center justify-center sm:h-[10rem] "></div>
				<div className=" text-stroke text-shadow ">
					<h1 className="animated-title mb-8 text-center text-4xl font-bold tracking-tight lg:mb-8 lg:text-center lg:text-6xl lg:font-extrabold lg:leading-none">
						<span className="gradient-text">IEEE ESSTHS</span> Student Branch
					</h1>

					{/* <img
			src={mosmosetImage}
			className="mx-auto mb-2 h-56 object-contain drop-shadow-lg sm:h-52"
			alt="TSYP 11"
			loading="lazy"
		/> */}
					<h1 className="mb-4 text-center text-xl font-bold tracking-tight lg:mb-7 lg:text-center lg:text-2xl lg:font-extrabold lg:leading-none">
						Hammam Sousse, Tunisia, since 2021
					</h1>
				</div>

				<div className="w-[20%] ">
					<img src="assets/logowhite_sb.png" loading="lazy" />
				</div>
			</header>
			<div className="col-span-12 flex flex-wrap items-center justify-evenly gap-8 rounded-3xl border-red-500 p-8 md:gap-12">
				{[
					{ title: "Members", value: "300" },
					{ title: "Events", value: "200" },
					{ title: "Awards", value: "15" },
					{ title: "Partners", value: "5" },
					{ title: "Officers", value: "40" },
				].map((e) => (
					<ScrollReveal key={e.title}>
						<div className="flex flex-col justify-center gap-2">
							<h1 className="text-center text-xl font-bold tracking-tight lg:text-center lg:text-2xl lg:font-extrabold lg:leading-none">
								<AnimatedCounter value={e.value} duration={2000} />
							</h1>
							<h1 className="text-center text-xl font-bold tracking-tight lg:text-center lg:text-2xl lg:font-extrabold lg:leading-none">
								{e.title}
							</h1>
						</div>
					</ScrollReveal>
				))}
			</div>

			<ScrollReveal>
				<section className="xflex container mx-auto grid flex-1 items-center justify-center gap-4 p-4 py-8 py-8 md:grid-cols-12 2xl:px-24">
					{/* <div className="col-span-6 mx-auto">
			<img
				src={SBGroupPic}
				className="mx-auto h-56 rounded-2xl object-cover sm:h-96"
				alt="TSYP 11"
				loading="lazy"
			/>
		</div> */}
					<div className="col-span-12 px-4 sm:px-6 md:px-8">
						<h1 className="mb-4 text-center text-2xl font-bold tracking-tight sm:text-3xl lg:mb-7 lg:text-start lg:text-5xl lg:font-extrabold lg:leading-tight">
							About IEEE ESSTHS Student Branch.
						</h1>
						<p className="mb-6 text-center text-base font-medium leading-relaxed sm:text-lg md:text-start md:text-xl md:font-normal">
							IEEE ESSTHS Student Branch, founded in 2020, is home to more than
							280 members, making it the largest Student Branch in Sousse, and
							7th in Tunisia Section. It encompasses 5 Technical Chapters: AESS,
							CS, IAS, PES, RAS, IES, and 2 Affinity Groups: SIGHT & WIE. We
							have had the honor of receiving more than 12 worldwide IEEE Awards
							across all fields through the dedication and commitment of each of
							our members.
							<br className="hidden sm:block" />
							Our mission is to empower Tunisian students with practical
							technical skills and real-world experience through collaborative
							open-source projects and humanitarian technology initiatives.
						</p>

						<div className="flex justify-center md:justify-start">
							<Link
								to={"https://www.facebook.com/essthsieee/"}
								target="_blank"
								rel="noreferrer"
								className="inline-block rounded-full border-2 border-gray-600 px-6 py-2 text-center text-sm font-medium transition hover:border-gray-900 focus:outline-none focus:ring-4 focus:ring-blue-300 dark:border-gray-400 dark:bg-black dark:hover:bg-white dark:hover:bg-opacity-20 dark:focus:ring-blue-800"
							>
								<span>Learn more about ESSTHS</span>
							</Link>
						</div>
					</div>
				</section>
			</ScrollReveal>

			<div className="col-span-12 mx-auto">
				<img
					src="../../assets/mosmoset.png"
					className="mx-auto mb-2 h-56 object-contain drop-shadow-lg sm:h-52"
					alt="TSYP 11"
					loading="lazy"
				/>
			</div>

			<section>
				<UpEvents chapter={upevents} />
			</section>
			<ScrollReveal>
				<section className="">
					<Chapters />
				</section>
			</ScrollReveal>

			<ScrollReveal>
				<section className="py-2 md:py-2">
					<Partners />
				</section>

				<section className="py-2 md:py-2">
					<ExCom />
				</section>
			</ScrollReveal>
			<ScrollReveal>
				<section className="py-2 md:py-2">
					<Chairs />
				</section>
			</ScrollReveal>
			<section>
				<EventSb chapter={events} />
			</section>

			<section className="xflex container mx-auto flex-1 p-4 py-8 md:py-12 2xl:px-24">
				<div className="mx-auto">
					<h1 className="mb-4 text-center text-2xl font-bold tracking-tight sm:text-3xl lg:mb-7 lg:text-start lg:text-5xl lg:font-extrabold lg:leading-none ">
						Find us here.
					</h1>
					<iframe
						title="tsyp location"
						src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d12935.840417133557!2d10.5974361!3d35.8499818!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x12fd8a6826eca57b%3A0xf698bd059d8e2d13!2s%C3%89cole%20sup%C3%A9rieure%20des%20sciences%20et%20de%20la%20technologie%20de%20Hammam%20Sousse!5e0!3m2!1sen!2stn!4v1688595702507!5m2!1sen!2stn"
						className="w-full rounded-2xl shadow-md"
						height="500"
						style={{
							border: 0,
							// width: "100%",
						}}
						allowFullScreen=""
						loading="lazy"
						referrerPolicy="no-referrer-when-downgrade"
					></iframe>
				</div>
			</section>
		</div>
	);
}

export function Chapters({
	title = "Our Chapters & Affinity Groups",
	isActivityMode = false,
}) {
	const chapters = [
		{
			name: "RAS",
			link: "/chapters/ras",
			img: "/assets/logos/ras.png",
			bg: "bg-[#740f0f]",
			bgcard: "#E8CDCC",
			background: "#740f0f",
			momos:
				"https://res.cloudinary.com/dytybjqwb/image/upload/v1741520286/momos_ras_feli4g.png",
		},
		{
			name: "CS",
			link: "/chapters/cs",
			img: "/assets/logos/cs.png",
			bg: "bg-[#c65503]",
			bgcard: "#ECCDB4",
			background: "#E8CDCC",
			momos:
				"https://res.cloudinary.com/dytybjqwb/image/upload/v1741520289/momos_cs_usy4ml.png",
		},
		{
			name: "AESS",
			link: "/chapters/aess",
			img: "/assets/logos/aess.png",
			bg: "bg-[#d9e2e5]",
			bgcard: "#d9e2e5",
			background: "#d9e2e5",
			momos: "/assets/momoset/momos_aess.png",
		},
		{
			name: "SIGHT",
			link: "/chapters/sight",
			img: "/assets/logos/sight.png",
			bg: "bg-[#a14706]",
			bgcard: "#EFCDB2",
			background: "#c65503",
			momos:
				"https://res.cloudinary.com/dytybjqwb/image/upload/v1741520220/momos_sight_yobxu2.png",
		},
		{
			name: "WIE",
			link: "/chapters/wie",
			img: "/assets/logos/wie.png",
			bg: "bg-[#4c1064]",
			bgcard: "#DBCCE1",
			background: "#4c1064",
			momos:
				"https://res.cloudinary.com/dytybjqwb/image/upload/v1741520256/momos_wied_chzjta.png",
		},
		{
			name: "IIP",
			link: "/chapters/iip",
			img: "/assets/logos/iip.png",
			bg: "bg-[#fff]",
			bgcard: "#B3DFC6",
			background: "#0e5b30",
			momos:
				"https://res.cloudinary.com/dytybjqwb/image/upload/v1741520781/momos_iip_r10xwj.png",
		},
	];
	return (
		<div>
			<div className="py-16">
				<div className="mb-12 flex items-center justify-center gap-3">
					<h2 className="text-center text-4xl font-bold">{title}</h2>
				</div>
				<div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-6 sm:grid-cols-2 lg:grid-cols-3">
					<div className="transition hover:scale-105">
						<Link
							target={isActivityMode ? "_blank" : "_self"}
							to={
								isActivityMode
									? "https://docs.google.com/spreadsheets/d/1nTX4tXHHvjP7tCk6qNjpUKkVSR4DClqlOsG0XR8aM2A/edit#gid=440899279"
									: "/chapters/ras"
							}
						>
							<img
								className="col-span-2 mx-auto h-36 w-64 rounded-2xl bg-[#740f0f] object-contain p-6 shadow-md shadow-gray-200 transition dark:shadow-gray-800 lg:col-span-1"
								src={"/assets/ras.png"}
								alt="TSYP2022"
								loading="lazy"
							/>
						</Link>
						<h1 className="mt-4 text-center text-lg font-extrabold">RAS</h1>
					</div>
					<div className="transition hover:scale-105">
						<Link
							target={isActivityMode ? "_blank" : "_self"}
							to={
								isActivityMode
									? "https://docs.google.com/spreadsheets/d/1nTX4tXHHvjP7tCk6qNjpUKkVSR4DClqlOsG0XR8aM2A/edit#gid=1163012429"
									: "/chapters/cs"
							}
						>
							<img
								className="col-span-2 mx-auto h-36 w-64 rounded-2xl bg-[#c65503] object-contain p-6 shadow-md shadow-gray-200 transition dark:shadow-gray-800 lg:col-span-1"
								src={"/assets/cs.png"}
								alt="TSYP2022"
								loading="lazy"
							/>
						</Link>
						<h1 className="mt-4 text-center text-lg font-extrabold">CS</h1>
					</div>
					<div className="transition hover:scale-105">
						<Link
							target={isActivityMode ? "_blank" : "_self"}
							to={
								isActivityMode
									? "https://docs.google.com/spreadsheets/d/1nTX4tXHHvjP7tCk6qNjpUKkVSR4DClqlOsG0XR8aM2A/edit#gid=1207037058"
									: "/chapters/aess"
							}
						>
							{" "}
							<img
								className="col-span-2 mx-auto h-36 w-64 rounded-2xl bg-[#d9e2e5] object-contain p-6 shadow-md shadow-gray-200 transition dark:shadow-gray-800 lg:col-span-1"
								src={"/assets/aess.png"}
								alt="TSYP2022"
								loading="lazy"
							/>
						</Link>
						<h1 className="mt-4 text-center text-lg font-extrabold">AESS</h1>
					</div>
					<div className="transition hover:scale-105">
						<Link
							target={isActivityMode ? "_blank" : "_self"}
							to={
								isActivityMode
									? "https://docs.google.com/spreadsheets/d/1nTX4tXHHvjP7tCk6qNjpUKkVSR4DClqlOsG0XR8aM2A/edit#gid=24605412"
									: "/chapters/sight"
							}
						>
							<img
								className="col-span-2 mx-auto h-36 w-64 rounded-2xl bg-[#a14706] object-contain p-6 shadow-md shadow-gray-200 transition dark:shadow-gray-800 lg:col-span-1"
								src={"/assets/sight.png"}
								alt="TSYP2022"
								loading="lazy"
							/>
						</Link>
						<h1 className="mt-4 text-center text-lg font-extrabold">SIGHT</h1>
					</div>
					<div className="transition hover:scale-105">
						<Link
							target={isActivityMode ? "_blank" : "_self"}
							to={
								isActivityMode
									? "https://docs.google.com/spreadsheets/d/1nTX4tXHHvjP7tCk6qNjpUKkVSR4DClqlOsG0XR8aM2A/edit#gid=1207037058"
									: "/chapters/wie"
							}
						>
							<img
								className="col-span-2 mx-auto h-36 w-64 rounded-2xl bg-[#4c1064] object-contain p-6 shadow-md shadow-gray-200 transition dark:shadow-gray-800 lg:col-span-1"
								src={"/assets/wie.png"}
								alt="TSYP2022"
								loading="lazy"
							/>
						</Link>
						<h1 className="mt-4 text-center text-lg font-extrabold">WIE</h1>
					</div>
					<div className="transition hover:scale-105">
						<Link
							target={isActivityMode ? "_blank" : "_self"}
							to={
								isActivityMode
									? "https://docs.google.com/spreadsheets/d/1nTX4tXHHvjP7tCk6qNjpUKkVSR4DClqlOsG0XR8aM2A/edit#gid=1207037058"
									: "/chapters/iip"
							}
						>
							<img
								className="col-span-2 mx-auto h-36 w-64 rounded-2xl bg-[#fff] object-contain p-6 shadow-md shadow-gray-200 transition dark:shadow-gray-800 lg:col-span-1"
								src={"/assets/iip.jpg"}
								alt="TSYP2022"
								loading="lazy"
							/>
						</Link>
						<h1 className="mt-4 text-center text-lg font-extrabold">IIP</h1>
					</div>
				</div>
			</div>
		</div>
	);
}

function Partners() {
		 const [darkMode, setDarkMode] = useState(false);
  
  useEffect(() => {
    // Check initial dark mode
    setDarkMode(document.documentElement.classList.contains('dark'));
    
    // Listen for changes
    const observer = new MutationObserver(() => {
      setDarkMode(document.documentElement.classList.contains('dark'));
    });
    
    observer.observe(document.documentElement, { attributes: true });
    return () => observer.disconnect();
  }, []);
	return (
		<div className="hadow-xl  rounded-2xl">
			<div className="mx-auto max-w-7xl px-6 lg:px-8">
				<h2 className="mb-12 text-center text-4xl font-bold">Our Partners</h2>
				<div className=" mx-auto mt-10 flex max-w-lg grid-cols-4 flex-wrap items-center justify-center gap-x-8 gap-y-10 sm:max-w-xl sm:grid-cols-6 sm:gap-x-10 lg:mx-0 lg:max-w-none lg:grid-cols-5">
					{/* <a
						href="https://www.satoripop.com/"
						target="_blank"
						rel="noreferrer"
						className="overflow-hidden rounded-full p-8 shadow-md shadow-gray-200 transition hover:scale-105"
					>
						<img
							className="col-span-2 h-[115px] w-[115px] object-contain transition hover:scale-105 dark:shadow-gray-800 dark:invert md:h-[200px] md:w-[200px] lg:col-span-1"
							src={"/assets/satoripop.png"}
							alt="satoripop"
							// width={200}
							// height={200}
							loading="lazy"
						/>
					</a> */}
					<a
						href="https://www.facebook.com/Bonepisousse"
						target="_blank"
						rel="noreferrer"
						className=" overflow-hidden rounded-full border-x-2 border-blue-500 dark:border-gray-500 p-2 shadow-md shadow-gray-200 transition hover:scale-105 dark:invert"
					>
						<div className="overflow-hidden rounded-full bg-[#f6f6f6] dark:bg-transparent p-4 shadow-md shadow-gray-200 dark:shadow-black transition hover:scale-105 dark:invert">
							<img
								className="col-span-2 h-[115px] w-[115px] object-contain transition hover:scale-105 dark:shadow-gray-800  md:h-[170px] md:w-[170px] lg:col-span-1"
								src={darkMode ? "/partners/bonepi_white.png":"/partners/bonepi.png"}
								alt="bonepi"
								// width={200}
								// height={200}
								loading="lazy"
							/>
						</div>
					</a>
					<a
						href="https://gomycode.com/"
						target="_blank"
						rel="noreferrer"
						className=" overflow-hidden rounded-full border-x-2 border-blue-500 dark:border-gray-500 p-2 shadow-md shadow-gray-200 transition hover:scale-105 dark:invert"
					>
						<div className="overflow-hidden rounded-full bg-[#f6f6f6] dark:bg-transparent p-4 shadow-md shadow-gray-200 dark:shadow-black transition hover:scale-105 dark:invert">
							<img
								className="col-span-2 h-[115px] w-[115px] object-contain transition hover:scale-105 dark:shadow-gray-800 md:h-[170px] md:w-[170px] lg:col-span-1"
								src={darkMode ? "/assets/gmc_white.png": "/assets/gmc.png"}
								alt="gomycode"
								// width={200}
								// height={200}
								loading="lazy"
							/>
						</div>
					</a>
					{/* <a
						href="https://www.pristiniaiuniversity.tn/"
						target="_blank"
						rel="noreferrer"
						className="overflow-hidden rounded-full p-8 shadow-md shadow-gray-200 transition hover:scale-105"
					>
						<img
							className="col-span-2 h-[115px] w-[115px] object-contain transition hover:scale-105 dark:shadow-gray-800 md:h-[200px] md:w-[200px] lg:col-span-1"
							src={"/assets/pristini.png"}
							alt="pristini"
							// width={200}
							// height={200}
							loading="lazy"
						/>
					</a> */}
					<a
						href="http://www.essths.rnu.tn/public/"
						target="_blank"
						rel="noreferrer"
					className=" overflow-hidden rounded-full border-x-2 border-blue-500 dark:border-gray-500 p-2 shadow-md shadow-gray-200 transition hover:scale-105 dark:invert"
					>
						<div className="overflow-hidden rounded-full bg-[#f6f6f6] dark:bg-transparent p-4 shadow-md shadow-gray-200 dark:shadow-black transition hover:scale-105 dark:invert">
							<img
								className="col-span-2 h-[115px] w-[115px] object-contain transition hover:scale-105 dark:shadow-gray-800  md:h-[170px] md:w-[170px] lg:col-span-1"
								src={darkMode ?"/partners/ESSTHSESwhite.png":"/assets/essths.png"}
								alt="essths"
								// width={200}
								// height={200}
								loading="lazy"
							/>
						</div>
					</a>

					<a
						href="
https://www.linkedin.com/company/ieee-essths-student-branch/?viewAsMember=true"
						target="_blank"
						rel="noreferrer"
						className=" overflow-hidden rounded-full border-x-2 border-blue-500 dark:border-gray-500 p-2 shadow-md shadow-gray-200 transition hover:scale-105 dark:invert"
					>
						<div className="overflow-hidden rounded-full bg-[#f6f6f6] dark:bg-transparent p-4 shadow-md shadow-gray-200 dark:shadow-black transition hover:scale-105 dark:invert">
							<img
								className="col-span-2 h-[115px] w-[115px] object-contain transition hover:scale-105    md:h-[170px] md:w-[170px] lg:col-span-1"
								src={darkMode ?"/partners/rokects_dark.png":"/partners/rokects.jpg"}
								alt="essths"
								// width={200}
								// height={200}
								loading="lazy"
							/>
						</div>
					</a>
				</div>
			</div>
		</div>
	);
}
