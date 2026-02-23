"use client";
import "./footer.css";
import { HoverIcon } from "@/components/hovericon";
import Image from "next/image";
import location from "../../public/Location.png";
import email from "../../public/email.png";
import phone from "../../public/Phone.png";
import logo from "../../public/logo.png";

export default function Footer() {
	return (
		<div className="footer flex flex-col text-white max-md:justify-end max-md:px-10 max-sm:px-10 sm:px-10 sm:py-4 md:px-10 lg:justify-between lg:px-16 lg:py-8 ">
			<div className="lg:item-center flex w-full max-sm:flex-col sm:flex-col sm:justify-center sm:gap-1 md:justify-center lg:flex-row lg:justify-between ">
				<div className="flex flex-col items-center sm:justify-center md:justify-center lg:justify-center">
					<div className="w-50 sm:h-35 flex flex-col items-center max-sm:h-40 md:h-40">
						<div className="w-50 relative h-20">
							<div
								className="flex items-center justify-center"
								style={{ position: "relative", width: "100%", height: "100%" }}
							>
								<a to="/">
									<Image
										loading="lazy"
										src={logo}
										className=" "
										alt="IEEE ESSTHS"
										layout="fill"
										objectFit="contain"
									/>
								</a>
							</div>
						</div>
						<div className="flex w-full flex-row justify-between">
							<div className="relative h-5">
								{" "}
								<HoverIcon
									objectfit="lg:p-2 md:p-4 max-sm:p-2 sm:p-3"
									className="border-1 flex cursor-pointer items-center justify-center rounded-full border-white p-5 hover:bg-white"
									href="https://github.com/"
									src="GitHub.svg"
									hoverSrc="GitHub_colored.svg"
									alt="GitHub"
								/>
							</div>

							<div className="relative h-5">
								{" "}
								<HoverIcon
									objectfit="lg:p-2 md:p-4 max-sm:p-2 sm:p-3"
									className="border-1 flex cursor-pointer items-center justify-center rounded-full border-white p-5 hover:bg-white"
									href="https://www.facebook.com/profile.php?id=61552210194532"
									src="Facebook.svg"
									hoverSrc="Facebook_hover.svg"
									alt="Facebook"
								/>{" "}
							</div>

							<div className="relative h-5">
								{" "}
								<HoverIcon
									objectfit="lg:p-2 md:p-4 max-sm:p-2 sm:p-3"
									className="border-1 flex cursor-pointer items-center justify-center rounded-full border-white p-5 hover:bg-white"
									href="https://www.instagram.com/ieee.aess.essths/"
									src="Instagram.svg"
									hoverSrc="Instagram_hover.svg"
									alt="Instagram"
								/>{" "}
							</div>

							<div className="relative h-5">
								{" "}
								<HoverIcon
									objectfit="lg:p-2 md:p-4 max-sm:p-2 sm:p-3"
									className="border-1 flex cursor-pointer items-center justify-center rounded-full border-white p-5 hover:bg-white"
									href="https://www.linkedin.com/"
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
							<a href="#home" className="cursor-pointer">
								Home
							</a>
						</div>
						<div>
							<a href="#about" className="cursor-pointer">
								About
							</a>
						</div>
						<div>
							<a href="#value" className="cursor-pointer">
								Values
							</a>
						</div>
						<div>
							<a href="#activities" className="cursor-pointer">
								Activities
							</a>
						</div>
						<div>
							<a href="#drone" className="cursor-pointer">
								Drone
							</a>{" "}
							Project
						</div>
						<div>
							<a href="#faq" className="cursor-pointer">
								FAQ
							</a>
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
										<Image
											className=" p-2"
											src={location}
											loading="lazy"
											fill={true}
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
										<Image
											alt="email"
											className="p-2"
											src={email}
											loading="lazy"
											fill={true}
										/>
									</div>
								</div>
							</div>
							ieee.aess.essths.sbc@gmail.com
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
										<Image
											className="rounded-full bg-none p-2"
											src={phone}
											loading="lazy"
											alt="phone"
											width={30}
											height={10}
										/>
									</div>
								</div>
							</div>
							+216 - 99 999 999
						</div>
					</div>
				</div>
			</div>
			<div className="item-center text-center">2025 © All Rights Reserved</div>
		</div>
	);
}
