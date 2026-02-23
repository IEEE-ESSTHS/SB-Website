import {
	faFacebook,
	faGithub,
	faInstagram,
	faLinkedin,
} from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Link, NavLink } from "react-router-dom";
import { twMerge } from "tailwind-merge";
import routes from "../routes";

import location from "../../../public/Location.png";
import { HoverIcon } from "./hovericon";
import email from "../../../public/email.png";
import "./footer.css";
import phone from "../../../public/Phone.png";
import logo from "../../../public/logo.png";
import { useEffect, useState } from "react";

export default function Footer() {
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
		<footer className="h-full w-full">
			<div className="footer flex flex-col text-[#386FB4] dark:text-white max-md:justify-end max-md:px-10 max-sm:px-10 sm:gap-10 sm:px-10 sm:py-4 md:gap-10 md:px-10 lg:justify-between lg:gap-20 lg:px-16 lg:py-1">
				<div className="lg:item-center flex w-full max-sm:flex-col sm:flex-col sm:justify-center sm:gap-1 md:justify-center lg:flex-row lg:justify-between ">
					<div className="flex flex-col items-center sm:justify-center md:justify-center lg:justify-center">
						<div className="w-50 sm:h-35 flex flex-col items-center max-sm:h-40 md:h-40">
							<div className="w-50 relative h-20">
								<div
									className="flex items-center justify-center"
									style={{
										position: "relative",
										width: "100%",
										height: "100%",
									}}
								>
									<a to="/">
										<img
											loading="lazy"
											src="logo.svg"
											className=" dark:invert dark:brightness-0 dark:hue-rotate-180"
											alt="IEEE ESSTHS"
										/>
									</a>
								</div>
							</div>
							<div className="flex w-full flex-row justify-evenly">
								<div className="relative ">
									{" "}
									<HoverIcon
										objectfit="lg:p-1 md:p-1 max-sm:p-2 sm:p-2"
										className="flex cursor-pointer items-center justify-center rounded-full border border-[#386FB4] p-1 hover:bg-white  dark:border-white"
										href="mailto:essths@ieee.tn"
										src={darkMode ? "Email_colored.svg" :"Email.svg"}
										hoverSrc="GitHub_colored.svg"
										alt="GitHub"
									/>
								</div>

								<div className="relative ">
									{" "}
									<HoverIcon
										objectfit="lg:p-1 md:p-1 max-sm:p-2 sm:p-2"
										className="flex cursor-pointer items-center justify-center rounded-full border border-[#386FB4] p-1 hover:bg-white"
										href="https://www.facebook.com/essthsieee"
										src="Facebook.svg"
										hoverSrc="Facebook_hover.svg"
										alt="Facebook"
									/>{" "}
								</div>

								<div className="relative ">
									{" "}
									<HoverIcon
										objectfit="lg:p-1 md:p-1 max-sm:p-2 sm:p-2"
										className="flex cursor-pointer items-center justify-center rounded-full border border-[#386FB4] p-1 hover:bg-white"
										href="https://www.instagram.com/ieee.essths.student.branch/"
										src="Instagram.svg"
										hoverSrc="Instagram_hover.svg"
										alt="Instagram"
									/>{" "}
								</div>

								<div className="relative ">
									{" "}
									<HoverIcon
										objectfit="lg:p-1 md:p-1 max-sm:p-2 sm:p-2 w-auto"
										className="flex cursor-pointer items-center justify-center rounded-full border border-[#386FB4] p-1 hover:bg-white"
										href="https://www.linkedin.com/company/ieee-essths-student-branch/?viewAsMember=true"
										src="LinkedIn.svg"
										hoverSrc="LinkedIn_hover.svg"
										alt="LinkedIn"
									/>
								</div>
							</div>
						</div>
					</div>
					<div
						className="flex flex-row max-md:justify-center max-sm:w-full max-sm:flex-1 max-sm:justify-evenly sm:w-full sm:flex-1 sm:justify-evenly lg:w-full lg:flex-1 lg:justify-end
          lg:gap-5
        
          "
					>
						<div className="flex flex-col justify-between gap-5">
							<div>
								<ul className="flex flex-col justify-between gap-5 text-sm text-gray-500 dark:text-gray-400">
									{routes
										.filter((r) => !r.mobile)
										.map((route) => (
											<li className="" key={route.title}>
												<NavLink
													className={({ isActive, isPending }) =>
														twMerge(
															"hover: focus: block text-gray-600 transition-all duration-75 hover:underline focus:font-bold dark:text-gray-400 dark:hover:text-gray-200",
															isActive
																? "font-bold  text-[#386FB4] dark:text-gray-200"
																: isPending
																? ""
																: ""
														)
													}
													to={route.href}
												>
													{route.title}
												</NavLink>
											</li>
										))}
								</ul>
							</div>
						</div>

						<div
							className="flex flex-col 
           
            gap-5 sm:w-auto sm:justify-start md:w-auto lg:w-auto "
						>
							<div>Contact</div>
							<div className="  md:text-md flex max-sm:text-sm sm:items-center sm:gap-1 md:items-center lg:justify-start   lg:gap-2">
								<div className="flex flex-row text-wrap">
									<div className="flex h-8 w-8 flex-row text-wrap">
										<div
											className="flex flex-row text-wrap"
											style={{
												position: "relative",
												height: "100%",
												width: "100%",
											}}
										>
											<img
												className=" p-2"
												src={location}
												loading="lazy"
												alt="location"
											/>
										</div>
									</div>
								</div>
								ESSTHS University - Sousse , Tunisia
							</div>
							<div className="   md:text-md flex max-sm:text-sm  sm:items-center  sm:gap-1     lg:justify-start   lg:gap-2">
								<div className="flex flex-row text-wrap">
									<div className="md:text-md flex h-8 w-8 flex-row text-wrap max-sm:text-sm   lg:justify-start">
										<div
											className="flex flex-row text-wrap"
											style={{
												position: "relative",
												height: "100%",
												width: "100%",
											}}
										>
											<img
												alt="email"
												className="p-2"
												src={email}
												loading="lazy"
											/>
										</div>
									</div>
								</div>
								essths@ieee.tn
							</div>
							<div className="    flex items-center max-md:text-sm  sm:justify-start  sm:gap-1 lg:justify-start   lg:gap-2">
								<div className="flex flex-row text-wrap">
									<div className="flex h-8 w-8 flex-row text-wrap">
										<div
											className="flex flex-row text-wrap"
											style={{
												position: "relative",
												height: "100%",
												width: "100%",
											}}
										>
											<img
												className="rounded-full bg-none p-2"
												src="Phone.png"
												loading="lazy"
												alt="phone"
												width={30}
												height={10}
											/>
										</div>
									</div>
								</div>
								+216 50 398 259
							</div>
						</div>
					</div>
				</div>
				<div className="flex flex-col justify-end text-center">
					2025 © All Rights Reserved
				</div>
			</div>
		</footer>
	);
}
