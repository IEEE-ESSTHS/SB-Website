import { useState, useEffect } from "react";
import "./chatbot.css";
import { twMerge } from "tailwind-merge";
import { botOptions } from "../../data/optionBot";

export const Chatbot = () => {
	const [messages, setMessages] = useState([]);
	const [userInput, setUserInput] = useState("");
	const [isOpen, setIsOpen] = useState(false);
	const [ishasOpen, sethasIsOpen] = useState(false);

	const [showTooltip, setShowTooltip] = useState(true);

	const [typing, setTyping] = useState(false);

	const [attention, setAttention] = useState(false);

	useEffect(() => {
		if (!isOpen) {
			const interval = setInterval(() => {
				setAttention(true);
				setTimeout(() => setAttention(false), 2000); // match animation duration
			}, 3500); // every 6 seconds

			return () => clearInterval(interval);
		}
	}, [isOpen]);
	const showBotMessage = (
		text,
		isOption = false,
		options = [],
		link = null
	) => {
		setTyping(true);
		setTimeout(() => {
			setMessages((prev) => [
				...prev,
				{ text, sender: "bot", isOption, options, link },
			]);
			setTyping(false);
		}, 700);
	};

	const handleOptionClick = (option) => {
		setMessages((prev) => [...prev, { text: option, sender: "user" }]);

		const botResponse = botOptions[option];

		if (botResponse) {
			showBotMessage(botResponse.answer, false, [], botResponse.link);
			if (botResponse.followUp) {
				if (botResponse.followUp.options) {
					setTimeout(() => {
						showBotMessage(
							botResponse.followUp.question,
							true,
							botResponse.followUp.options
						);
					}, 1000);
				} else if (botResponse.followUp.link) {
					setTimeout(() => {
						showBotMessage(
							botResponse.followUp.question,
							false,
							[],
							botResponse.followUp.link
						);
					}, 1000);
				}
			}
		} else {
			showBotMessage("Sorry, I don’t have information on that yet.");
		}
	};

	useEffect(() => {
		if (isOpen) {
			const { question, options } = botOptions.initial;
			showBotMessage(question, true, options);
		} else {
			setMessages([]);
		}
	}, [isOpen]);

	const handleSendMessage = () => {
		if (!userInput.trim()) return;

		const input = userInput.trim();
		setMessages((prev) => [...prev, { text: input, sender: "user" }]);
		setUserInput("");

		// Normalize input to match botOptions keys
		const matchKey = Object.keys(botOptions).find(
			(key) => key.toLowerCase() === input.toLowerCase()
		);

		const botResponse = botOptions[matchKey];

		if (botResponse) {
			showBotMessage(botResponse.answer);
			if (botResponse.followUp) {
				setTimeout(() => {
					showBotMessage(
						botResponse.followUp.question,
						true,
						botResponse.followUp.options
					);
				}, 1000);
			}
		} else {
			showBotMessage("Sorry, I don't have information on that yet.");
		}
	};
	const togglePopup = () => {
		setIsOpen(!isOpen);
		sethasIsOpen(true);
		if (!isOpen) setShowTooltip(false); // hide tooltip when opening chat
	};

	useEffect(() => {
		const timer = setTimeout(() => {
			setShowTooltip(false);
		}, 5000); // 10000ms = 10 seconds

		return () => clearTimeout(timer); // cleanup on unmount
	}, []);

	return (
		<div>
			{!isOpen && (
				<div className="fixed z-50">
					<div className="relative  ">
						<img
							src="../../../assets/mosmos.png"
							className={twMerge(
								"fixed top-20  h-24 rotate-45 cursor-pointer object-contain transition hover:scale-110 md:bottom-24 md:right-0 md:top-auto md:-rotate-45",
								attention && !ishasOpen && "mosmos-glow-gradient"
							)}
							alt="mosmos mascot"
							onClick={togglePopup}
						/>
						{showTooltip && (
							<div
								className={twMerge(
									"tooltip  fixed left-4 top-36   cursor-pointer hover:scale-110 md:bottom-20 md:left-auto md:right-4 md:top-auto",
									!ishasOpen
								)}
							>
								Hello ! welcome to our website ,<br></br> wanna learn about us ?
							</div>
						)}
					</div>
				</div>
			)}

			{isOpen && (
				<div className="chatbot-popup">
					<button className="closebutton" onClick={togglePopup}>
						x
					</button>
					<div className="chat-container">
						{messages.map((message, index) => (
							<div
								key={index}
								className={`message-row ${message.sender}-message`}
							>
								{message.sender === "bot" && (
									<div className="bot-avatar">
										<i className="bot-icon">
											{" "}
											<img src="../assets/mosmos.png" alt="mosmos mascot" />
										</i>
									</div>
								)}
								<div className={`message-bubble ${message.sender}-bubble`}>
									<p>{message.text}</p>

									{message.link && (
										<div className="special-link-wrapper">
											<a
												href={message.link}
												target="_blank"
												rel="noopener noreferrer"
												className="special-link"
											>
												🔗 Click here !
											</a>
										</div>
									)}

									{message.isOption && (
										<div className="options">
											{message.options.map((option, idx) => (
												<button
													key={idx}
													className="option-button"
													onClick={() => handleOptionClick(option)}
												>
													{option}
												</button>
											))}
										</div>
									)}
								</div>
							</div>
						))}
						{typing && (
							<div className="message-row bot-message">
								<div className="bot-avatar">
									{" "}
									<img src="../assets/mosmos.png" alt="mosmos mascot" />
								</div>
								<div className="typing-indicator">
									<div className="dot"></div>
									<div className="dot"></div>
									<div className="dot"></div>
								</div>
							</div>
						)}
					</div>

					{/* <div className="input-container">
						<input
							type="text"
							value={userInput}
							onChange={(e) => setUserInput(e.target.value)}
							placeholder="Type a message"
						/>
						<button onClick={handleSendMessage}>Send</button>
					</div> */}
				</div>
			)}
		</div>
	);
};

export default Chatbot;
