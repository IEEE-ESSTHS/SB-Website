export const botOptions = {
	initial: {
		question:
			"Hello! Our Student branch is currently working on different events , Do you want to know more them?",
		options: [
			"Road To Xtreme",
			"Tech4Education Webinar",
			"Drone Project",
			"No I just want general information",
		],
	},
	"No I just want general information": {
		answer: "What Do you want to learn ?",
		followUp: {
			question: "What do you want to know?",
			options: ["What is IEEE", "IEEE ESSTHS", "Chapters and Affinity group"],
		},
	},
	"Hello": {
		answer: "Hello! .",
		followUp: {
			question: "What do you want to know?",
			options: ["What is IEEE", "IEEE ESSTHS", "Chapters and Affinity group"],
		},
	},
	"What is IEEE": {
		answer:
			"IEEE is the world’s largest technical professional organization dedicated to advancing technology for humanity.",
	},
	"IEEE ESSTHS": {
		answer:
			"IEEE ESSTHS is our student branch at the Higher School of Sciences and Technology of Hammam Sousse.",
		followUp: {
			question: "What would you like to know about IEEE ESSTHS?",
			options: ["Registration & Fees", "Facebook Page", "Events"],
		},
	},
	"Events": {
		answer: " Our Student branch is currently working on different events :",
		options: ["AI Bootcamp 2025", "Open Mic Orientation 4.0", "Drone Project"],
	},
	"Chapters and Affinity group": {
		answer: "Our student branch hosts several chapters and affinity groups.",
		followUp: {
			question: "What would you like to know about them?",
			options: ["Fees"],
		},
	},
	"Registration & Fees": {
		answer: "The IEEE student registration fee is around 50DT annually.",
		link: "https://docs.google.com/forms/d/e/1FAIpQLSfdPiGMgp3xIv9lMfxPXRRKZNO2xJzV1dmvvRLo3_YC3cLyJA/viewform",
	},

	"Fees": {
		answer: "The IEEE student registration fee is around 50DT annually.",
		link: "https://docs.google.com/forms/d/e/1FAIpQLSfdPiGMgp3xIv9lMfxPXRRKZNO2xJzV1dmvvRLo3_YC3cLyJA/viewform",
	},
	"Facebook Page": {
		answer: "You can follow us here: https://facebook.com/ieeeessths",
	},
	"Road To Xtreme": {
		answer:
			"AI Bootcamp 2025 is a beginner friendly bootcamp for people ineterested in learning AI, sadly registration has been closed , but do stay updated on our next event by following our page ! ",
		link: "https://www.facebook.com/IEEE.CS.ESSTHS",
	},

	"Tech4Education Webinar": {
		answer:
			" aims to bring together youth, civil society, and technology experts to discuss how technology can advance inclusive and quality education in Tunisia. It will explore opportunities for youth empowerment, digital learning, and sustainable education practices.  ",
		
	},
	"Drone Project": {
		answer:
			"It’s a hands-on project where we team up to learn, share updates, and build a drone together ,step by step, from parts to flight. Each session brings us closer to making it fly. ",
		followUp: {
			question:
				"You can contact our Aess Chair , Emna Chermiti  for more info !",
			link: "https://www.facebook.com/emna.ch.3979",
		},
	},
	"Events": {
		answer:
			"We organize technical workshops, seminars, and webinars regularly.",
	},
};
