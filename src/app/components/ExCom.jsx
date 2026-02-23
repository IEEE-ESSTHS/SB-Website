import "./exCome.css";

export default function ExCom() {
	return (
		<div className="xflex container mx-auto flex-1 p-4 py-8 2xl:px-24">
			<div className="mb-8 items-center text-center text-2xl font-bold sm:text-3xl lg:text-4xl">
				Meet the Executive Committee
			</div>
			<div className="grid grid-cols-4 grid-rows-2 sm:grid-cols-4 sm:grid-rows-2 md:grid-rows-1 gap-4  lg:grid-cols-6 md:grid-cols-6 md:gap-4  ">
				{teamData
					?.filter((s) => !!s?.active)
					?.map((speaker) => (
						// <Link
						// 	key={speaker.name}
						// 	to={speaker.name}
						// 	className="col-span-6 rounded-xl border-2 p-2 transition hover:border-gray-600 focus:border-gray-900 dark:border-gray-800 dark:hover:border-gray-600 dark:focus:border-gray-500 md:col-span-3 lg:col-span-2"
						// >
<div
  key={speaker.name}
  className="group relative rounded-3xl p-6 col-span-1 md:col-span-2 lg:col-span-1 overflow-hidden
             
             bg-transparent from-blue-600/200 via-blue-500/100 to-transparent
             dark:from-blue-950/60 dark:via-blue-900/40 dark:to-blue-950/60
             
             
             
             border border-blue-500/100 dark:border-blue-400/20
             
             shadow-2xl shadow-blue-900/50
             
             hover:shadow-blue-500/40 hover:border-blue-400/50
             hover:scale-[1.02] 
             transition-all duration-500"
>
  {/* Main glossy shine effect - like clean glass */}
  <div className="absolute inset-0 rounded-3xl overflow-hidden pointer-events-none">
    {/* Top-to-bottom gradient shine (always visible) */}
    <div className="absolute inset-0 
                    bg-gradient-to-b from-blue-200/20 dark:from-transparent via-transparent to-transparent
                    opacity-40" />
    
    {/* Diagonal animated shine sweep - the main effect! */}
    <div className="absolute inset-0 
                    bg-gradient-to-br from-blue-200 via-white/30 to-transparent
                    opacity-0 group-hover:opacity-100
                    translate-x-[-100%] translate-y-[-100%] 
                    group-hover:translate-x-[100%] group-hover:translate-y-[100%]
                    transition-all duration-1000 ease-out
                    blur-xl" />
    
    {/* Secondary shine for extra sparkle */}
    <div className="absolute inset-0 
                    bg-gradient-to-tr from-blue-600/20 dark:via-blue-500/100 via-blue-200 to-transparent
                    opacity-0 group-hover:opacity-100
                    translate-x-[-100%] translate-y-[100%] 
                    group-hover:translate-x-[100%] group-hover:translate-y-[-100%]
                    transition-all duration-1200 ease-out
                    blur-2xl" />
    
    {/* Glass refraction effect */}
    <div className="absolute top-0 left-0 right-0 h-1/2
                    bg-gradient-to-b from-white dark:from-transparent via-white to-transparent
                    group-hover:from-blue-600/20 dark:group-hover:from-blue-500/20  group-hover:transparent
                    transition-all duration-500" />
    
    {/* Edge highlights */}
    <div className="absolute top-0 left-0 w-32 h-32
                    bg-gradient-to-br from-blue-600/20 dark:from-transparent to-transparent
                    blur-2xl
                    opacity-50 group-hover:opacity-80
                    transition-opacity duration-500" />
    
    <div className="absolute bottom-0 right-0 w-32 h-32
                    bg-gradient-to-tl from-blue-600/20 to-transparent
                    blur-2xl
                    opacity-0 group-hover:opacity-60
                    transition-opacity duration-500" />
  </div>
  
  {/* Ambient glow behind card */}
  <div className="absolute -inset-2 blur-3xl 
                  opacity-0 
                  transition-opacity duration-500 -z-10" />
  
  {/* Content */}
  <div className="relative z-10 ">
    <img
      style={{ objectPosition: "center" }}
      src={speaker.imageSmall.url}
      alt=""
      className="p-4 aspect-[12/16] w-full rounded-xl object-cover sm:aspect-[12/16]
               
              
                 transition-all duration-500"
      loading="lazy"
    />
    
    <div className="-mt-10 text-center sm:-mt-8 md:-mt-12">
      <div className="font-bold text-blue-900 dark:text-blue-200  group-hover:text-blue-900 transition-colors duration-300">
        {speaker.name}
      </div>
      <div className="text-sm text-blue-600 font-bold dark:text-white group-hover:text-blue-600/100 transition-colors duration-300">
        {speaker.title}
        {false && `, ${speaker.company.name}`}
      </div>
    </div>
  </div>
</div>
						// </Link>
					))}
			</div>
		</div>
	);
}

export const teamData = [
	{
		active: true,
		name: "Arije Ben Abdel Hamid",
		bio: "Lydia Hallie is a Staff Developer Advocate who primarily works with JavaScript, React, Node, GraphQL, and serverless technologies. She also spends her time mentoring and doing in-person training sessions.",
		title: "Chair",
		talk: {
			title: "Keynote",
			description:
				"TSYP 11 Conf kicks off with Vercel CEO Guillermo Rauch (@rauchg) revealing the latest announcements, features, and improvements. He's joined by Lee, Lydia, and Delba to hear the latest Next.js updates.",
			youtube: "https://www.youtube.com/watch?v=NiknNI_0J48",
		},
		slug: "rauchg",
		twitterUsername: "rauchg",
		company: {
			name: "Vercel",
		},
		image: {
			url: "https://www.datocms-assets.com/35255/1665002893-t0caq00tu-u0cal2338-286336d9a71b-512.png",
		},
		imageSmall: {
			url: "https://res.cloudinary.com/dytybjqwb/image/upload/v1740351691/arije_wfumxl.png",
		},
	},
	{
		active: true,
		name: "Yomna Ismail",
		bio: "Lydia Hallie is a Staff Developer Advocate who primarily works with JavaScript, React, Node, GraphQL, and serverless technologies. She also spends her time mentoring and doing in-person training sessions.",
		title: "Vice Chair",
		talk: {
			title: "Keynote",
			description:
				"TSYP 11 Conf kicks off with Vercel CEO Guillermo Rauch (@rauchg) revealing the latest announcements, features, and improvements. He's joined by Lee, Lydia, and Delba to hear the latest Next.js updates.",
			youtube: "https://www.youtube.com/watch?v=NiknNI_0J48",
		},
		slug: "rauchg",
		twitterUsername: "rauchg",
		company: {
			name: "Vercel",
		},
		image: {
			url: "https://res.cloudinary.com/dytybjqwb/image/upload/v1741222794/yomna_vhkxfs.png",
		},
		imageSmall: {
			url: "https://res.cloudinary.com/dytybjqwb/image/upload/v1740351983/yomna_trtdlf.png",
		},
	},
	{
		active: true,
		name: "Yassmine Sahli",
		bio: "Lydia Hallie is a Staff Developer Advocate who primarily works with JavaScript, React, Node, GraphQL, and serverless technologies. She also spends her time mentoring and doing in-person training sessions.",
		title: "General Secretary",
		talk: {
			title: "Keynote",
			description:
				"TSYP 11 Conf kicks off with Vercel CEO Guillermo Rauch (@rauchg) revealing the latest announcements, features, and improvements. He's joined by Lee, Lydia, and Delba to hear the latest Next.js updates.",
			youtube: "https://www.youtube.com/watch?v=NiknNI_0J48",
		},
		slug: "rauchg",
		twitterUsername: "rauchg",
		company: {
			name: "Vercel",
		},
		image: {
			url: "https://res.cloudinary.com/dytybjqwb/image/upload/v1741222794/yassmine_jszfdz.png",
		},
		imageSmall: {
			url: "https://res.cloudinary.com/dytybjqwb/image/upload/v1740353036/yassmine_dnnoj2.png",
		},
	},
	{
		active: true,
		name: "Treasurer",
		bio: "Lydia Hallie is a Staff Developer Advocate who primarily works with JavaScript, React, Node, GraphQL, and serverless technologies. She also spends her time mentoring and doing in-person training sessions.",
		title: "Naissen Chebbi",
		talk: {
			title: "Keynote",
			description:
				"TSYP 11 Conf kicks off with Vercel CEO Guillermo Rauch (@rauchg) revealing the latest announcements, features, and improvements. He's joined by Lee, Lydia, and Delba to hear the latest Next.js updates.",
			youtube: "https://www.youtube.com/watch?v=NiknNI_0J48",
		},
		slug: "rauchg",
		twitterUsername: "rauchg",
		company: {
			name: "Vercel",
		},
		image: {
			url: "https://res.cloudinary.com/dytybjqwb/image/upload/v1741222796/arije_fi9u5i.png",
		},
		imageSmall: {
			url: "https://res.cloudinary.com/dytybjqwb/image/upload/v1740353116/naissen_s4m1a0.png",
		},
	},
	{
		active: true,
		name: "Nesrine Ncibi",
		bio: "Lydia Hallie is a Staff Developer Advocate who primarily works with JavaScript, React, Node, GraphQL, and serverless technologies. She also spends her time mentoring and doing in-person training sessions.",
		title: "Webmaster",
		talk: {
			title: "Keynote",
			description:
				"TSYP 11 Conf kicks off with Vercel CEO Guillermo Rauch (@rauchg) revealing the latest announcements, features, and improvements. He's joined by Lee, Lydia, and Delba to hear the latest Next.js updates.",
			youtube: "https://www.youtube.com/watch?v=NiknNI_0J48",
		},
		slug: "rauchg",
		twitterUsername: "rauchg",
		company: {
			name: "Vercel",
		},
		image: {
			url: "https://www.datocms-assets.com/35255/1665002893-t0caq00tu-u0cal2338-286336d9a71b-512.png",
		},
		imageSmall: {
			url: "https://res.cloudinary.com/dytybjqwb/image/upload/v1740353378/Nesrine_bb4loj.png",
		},
	},

	{
		active: true,
		name: "Fourat Idani",
		bio: "Lydia Hallie is a Staff Developer Advocate who primarily works with JavaScript, React, Node, GraphQL, and serverless technologies. She also spends her time mentoring and doing in-person training sessions.",
		title: "Media Chief",
		talk: {
			title: "Keynote",
			description:
				"TSYP 11 Conf kicks off with Vercel CEO Guillermo Rauch (@rauchg) revealing the latest announcements, features, and improvements. He's joined by Lee, Lydia, and Delba to hear the latest Next.js updates.",
			youtube: "https://www.youtube.com/watch?v=NiknNI_0J48",
		},
		slug: "rauchg",
		twitterUsername: "rauchg",
		company: {
			name: "Vercel",
		},
		image: {
			url: "https://res.cloudinary.com/dytybjqwb/image/upload/v1741222792/fourat_fgoizt.png",
		},
		imageSmall: {
			url: "https://res.cloudinary.com/dytybjqwb/image/upload/v1740353114/fourat_xhwrpv.png",
		},
	},
];
export const teamData2024 = [
	{
		active: true,
		name: "Nour Jeday",
		bio: "Lydia Hallie is a Staff Developer Advocate who primarily works with JavaScript, React, Node, GraphQL, and serverless technologies. She also spends her time mentoring and doing in-person training sessions.",
		title: "Chair",
		talk: {
			title: "Keynote",
			description:
				"TSYP 11 Conf kicks off with Vercel CEO Guillermo Rauch (@rauchg) revealing the latest announcements, features, and improvements. He's joined by Lee, Lydia, and Delba to hear the latest Next.js updates.",
			youtube: "https://www.youtube.com/watch?v=NiknNI_0J48",
		},
		slug: "rauchg",
		twitterUsername: "rauchg",
		company: {
			name: "Vercel",
		},
		image: {
			url: "https://www.datocms-assets.com/35255/1665002893-t0caq00tu-u0cal2338-286336d9a71b-512.png",
		},
		imageSmall: {
			url: "/assets/people/Nour Jeday-Chair.jpg",
		},
	},
	{
		active: true,
		name: "Ameni Chokri",
		bio: "Lydia Hallie is a Staff Developer Advocate who primarily works with JavaScript, React, Node, GraphQL, and serverless technologies. She also spends her time mentoring and doing in-person training sessions.",
		title: "Vice Chair",
		talk: {
			title: "Keynote",
			description:
				"TSYP 11 Conf kicks off with Vercel CEO Guillermo Rauch (@rauchg) revealing the latest announcements, features, and improvements. He's joined by Lee, Lydia, and Delba to hear the latest Next.js updates.",
			youtube: "https://www.youtube.com/watch?v=NiknNI_0J48",
		},
		slug: "rauchg",
		twitterUsername: "rauchg",
		company: {
			name: "Vercel",
		},
		image: {
			url: "https://www.datocms-assets.com/35255/1665002893-t0caq00tu-u0cal2338-286336d9a71b-512.png",
		},
		imageSmall: {
			url: "/assets/people/Ameni Chokri Vice-Chair.png",
		},
	},
	{
		active: true,
		name: "Farah Fassi",
		bio: "Lydia Hallie is a Staff Developer Advocate who primarily works with JavaScript, React, Node, GraphQL, and serverless technologies. She also spends her time mentoring and doing in-person training sessions.",
		title: "General Secretary",
		talk: {
			title: "Keynote",
			description:
				"TSYP 11 Conf kicks off with Vercel CEO Guillermo Rauch (@rauchg) revealing the latest announcements, features, and improvements. He's joined by Lee, Lydia, and Delba to hear the latest Next.js updates.",
			youtube: "https://www.youtube.com/watch?v=NiknNI_0J48",
		},
		slug: "rauchg",
		twitterUsername: "rauchg",
		company: {
			name: "Vercel",
		},
		image: {
			url: "https://www.datocms-assets.com/35255/1665002893-t0caq00tu-u0cal2338-286336d9a71b-512.png",
		},
		imageSmall: {
			url: "/assets/people/Farah Fassi-SG.jpg",
		},
	},
	{
		active: true,
		name: "Treasurer",
		bio: "Lydia Hallie is a Staff Developer Advocate who primarily works with JavaScript, React, Node, GraphQL, and serverless technologies. She also spends her time mentoring and doing in-person training sessions.",
		title: "Ons Lassoued",
		talk: {
			title: "Keynote",
			description:
				"TSYP 11 Conf kicks off with Vercel CEO Guillermo Rauch (@rauchg) revealing the latest announcements, features, and improvements. He's joined by Lee, Lydia, and Delba to hear the latest Next.js updates.",
			youtube: "https://www.youtube.com/watch?v=NiknNI_0J48",
		},
		slug: "rauchg",
		twitterUsername: "rauchg",
		company: {
			name: "Vercel",
		},
		image: {
			url: "https://www.datocms-assets.com/35255/1665002893-t0caq00tu-u0cal2338-286336d9a71b-512.png",
		},
		imageSmall: {
			url: "/assets/people/OnsLassoued-Treasurer .jpeg",
		},
	},
	{
		active: true,
		name: "Hichem Fantar",
		bio: "Lydia Hallie is a Staff Developer Advocate who primarily works with JavaScript, React, Node, GraphQL, and serverless technologies. She also spends her time mentoring and doing in-person training sessions.",
		title: "Webmaster",
		talk: {
			title: "Keynote",
			description:
				"TSYP 11 Conf kicks off with Vercel CEO Guillermo Rauch (@rauchg) revealing the latest announcements, features, and improvements. He's joined by Lee, Lydia, and Delba to hear the latest Next.js updates.",
			youtube: "https://www.youtube.com/watch?v=NiknNI_0J48",
		},
		slug: "rauchg",
		twitterUsername: "rauchg",
		company: {
			name: "Vercel",
		},
		image: {
			url: "https://www.datocms-assets.com/35255/1665002893-t0caq00tu-u0cal2338-286336d9a71b-512.png",
		},
		imageSmall: {
			url: "/assets/people/Hichem Fantar - Webmaster.jpeg",
		},
	},
	{
		active: true,
		name: "Arije Ben Abdel Hamid",
		bio: "Lydia Hallie is a Staff Developer Advocate who primarily works with JavaScript, React, Node, GraphQL, and serverless technologies. She also spends her time mentoring and doing in-person training sessions.",
		title: "Human Resources Chief",
		talk: {
			title: "Keynote",
			description:
				"TSYP 11 Conf kicks off with Vercel CEO Guillermo Rauch (@rauchg) revealing the latest announcements, features, and improvements. He's joined by Lee, Lydia, and Delba to hear the latest Next.js updates.",
			youtube: "https://www.youtube.com/watch?v=NiknNI_0J48",
		},
		slug: "rauchg",
		twitterUsername: "rauchg",
		company: {
			name: "Vercel",
		},
		image: {
			url: "https://www.datocms-assets.com/35255/1665002893-t0caq00tu-u0cal2338-286336d9a71b-512.png",
		},
		imageSmall: {
			url: "/assets/people/Arije Ben bdel Hamid -HR Chief .jpeg",
		},
	},

	{
		active: true,
		name: "Med Amine Achour",
		bio: "Lydia Hallie is a Staff Developer Advocate who primarily works with JavaScript, React, Node, GraphQL, and serverless technologies. She also spends her time mentoring and doing in-person training sessions.",
		title: "Media Chief",
		talk: {
			title: "Keynote",
			description:
				"TSYP 11 Conf kicks off with Vercel CEO Guillermo Rauch (@rauchg) revealing the latest announcements, features, and improvements. He's joined by Lee, Lydia, and Delba to hear the latest Next.js updates.",
			youtube: "https://www.youtube.com/watch?v=NiknNI_0J48",
		},
		slug: "rauchg",
		twitterUsername: "rauchg",
		company: {
			name: "Vercel",
		},
		image: {
			url: "https://www.datocms-assets.com/35255/1665002893-t0caq00tu-u0cal2338-286336d9a71b-512.png",
		},
		imageSmall: {
			url: "/assets/people/Med Amine Achour - Media Chief.jpg",
		},
	},
];

export const teamData2023 = [
	{
		active: true,
		name: "Rima Fathallah",
		bio: "Lydia Hallie is a Staff Developer Advocate who primarily works with JavaScript, React, Node, GraphQL, and serverless technologies. She also spends her time mentoring and doing in-person training sessions.",
		title: "Chair",
		talk: {
			title: "Keynote",
			description:
				"TSYP 11 Conf kicks off with Vercel CEO Guillermo Rauch (@rauchg) revealing the latest announcements, features, and improvements. He's joined by Lee, Lydia, and Delba to hear the latest Next.js updates.",
			youtube: "https://www.youtube.com/watch?v=NiknNI_0J48",
		},
		slug: "rauchg",
		twitterUsername: "rauchg",
		company: {
			name: "Vercel",
		},
		image: {
			url: "https://www.datocms-assets.com/35255/1665002893-t0caq00tu-u0cal2338-286336d9a71b-512.png",
		},
		imageSmall: {
			url: "https://essths.ieee.tn/excoms/chair.jpg",
		},
	},
	{
		active: true,
		name: "Ahmed Hmila",
		bio: "Lydia Hallie is a Staff Developer Advocate who primarily works with JavaScript, React, Node, GraphQL, and serverless technologies. She also spends her time mentoring and doing in-person training sessions.",
		title: "Vice Chair",
		talk: {
			title: "Keynote",
			description:
				"TSYP 11 Conf kicks off with Vercel CEO Guillermo Rauch (@rauchg) revealing the latest announcements, features, and improvements. He's joined by Lee, Lydia, and Delba to hear the latest Next.js updates.",
			youtube: "https://www.youtube.com/watch?v=NiknNI_0J48",
		},
		slug: "rauchg",
		twitterUsername: "rauchg",
		company: {
			name: "Vercel",
		},
		image: {
			url: "https://www.datocms-assets.com/35255/1665002893-t0caq00tu-u0cal2338-286336d9a71b-512.png",
		},
		imageSmall: {
			url: "/assets/OC pictures/ahmed_hmila.jpg",
		},
	},
	{
		active: true,
		name: "Fedi Nabli",
		bio: "Lydia Hallie is a Staff Developer Advocate who primarily works with JavaScript, React, Node, GraphQL, and serverless technologies. She also spends her time mentoring and doing in-person training sessions.",
		title: "Webmaster",
		talk: {
			title: "Keynote",
			description:
				"TSYP 11 Conf kicks off with Vercel CEO Guillermo Rauch (@rauchg) revealing the latest announcements, features, and improvements. He's joined by Lee, Lydia, and Delba to hear the latest Next.js updates.",
			youtube: "https://www.youtube.com/watch?v=NiknNI_0J48",
		},
		slug: "rauchg",
		twitterUsername: "rauchg",
		company: {
			name: "Vercel",
		},
		image: {
			url: "https://www.datocms-assets.com/35255/1665002893-t0caq00tu-u0cal2338-286336d9a71b-512.png",
		},
		imageSmall: {
			url: "https://essths.ieee.tn/excoms/webmaster.jpg",
		},
	},
	{
		active: true,
		name: "Ahmed Hmila",
		bio: "Lydia Hallie is a Staff Developer Advocate who primarily works with JavaScript, React, Node, GraphQL, and serverless technologies. She also spends her time mentoring and doing in-person training sessions.",
		title: "Human Resources Chief",
		talk: {
			title: "Keynote",
			description:
				"TSYP 11 Conf kicks off with Vercel CEO Guillermo Rauch (@rauchg) revealing the latest announcements, features, and improvements. He's joined by Lee, Lydia, and Delba to hear the latest Next.js updates.",
			youtube: "https://www.youtube.com/watch?v=NiknNI_0J48",
		},
		slug: "rauchg",
		twitterUsername: "rauchg",
		company: {
			name: "Vercel",
		},
		image: {
			url: "https://www.datocms-assets.com/35255/1665002893-t0caq00tu-u0cal2338-286336d9a71b-512.png",
		},
		imageSmall: {
			url: "/assets/OC pictures/ahmed_hmila.jpg",
		},
	},

	{
		active: true,
		name: "Yasmine Douik",
		bio: "Lydia Hallie is a Staff Developer Advocate who primarily works with JavaScript, React, Node, GraphQL, and serverless technologies. She also spends her time mentoring and doing in-person training sessions.",
		title: "General Secretary",
		talk: {
			title: "Keynote",
			description:
				"TSYP 11 Conf kicks off with Vercel CEO Guillermo Rauch (@rauchg) revealing the latest announcements, features, and improvements. He's joined by Lee, Lydia, and Delba to hear the latest Next.js updates.",
			youtube: "https://www.youtube.com/watch?v=NiknNI_0J48",
		},
		slug: "rauchg",
		twitterUsername: "rauchg",
		company: {
			name: "Vercel",
		},
		image: {
			url: "https://www.datocms-assets.com/35255/1665002893-t0caq00tu-u0cal2338-286336d9a71b-512.png",
		},
		imageSmall: {
			url: "https://essths.ieee.tn/excoms/sg.jpg",
		},
	},
	{
		active: true,
		name: "Treasurer",
		bio: "Lydia Hallie is a Staff Developer Advocate who primarily works with JavaScript, React, Node, GraphQL, and serverless technologies. She also spends her time mentoring and doing in-person training sessions.",
		title: "Aymen Lassouad",
		talk: {
			title: "Keynote",
			description:
				"TSYP 11 Conf kicks off with Vercel CEO Guillermo Rauch (@rauchg) revealing the latest announcements, features, and improvements. He's joined by Lee, Lydia, and Delba to hear the latest Next.js updates.",
			youtube: "https://www.youtube.com/watch?v=NiknNI_0J48",
		},
		slug: "rauchg",
		twitterUsername: "rauchg",
		company: {
			name: "Vercel",
		},
		image: {
			url: "https://www.datocms-assets.com/35255/1665002893-t0caq00tu-u0cal2338-286336d9a71b-512.png",
		},
		imageSmall: {
			url: "https://essths.ieee.tn/excoms/treasurer.jpg",
		},
	},
];
