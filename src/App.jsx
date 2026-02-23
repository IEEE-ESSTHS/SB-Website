import { createBrowserRouter, RouterProvider } from "react-router-dom";
import React from 'react'
import AppLayout from "./app/components/AppLayout.jsx";
import ActivitiesPage from "./app/pages/Activities.page.jsx";
import ChapterPage from "./app/pages/Chapter.page.jsx";
import ChaptersPage from "./app/pages/Chapters.page.jsx";
import ContactPage from "./app/pages/Contact.page.jsx";
import HomePage from "./app/pages/Home.page.jsx";
import TeamPage from "./app/pages/Team.page.jsx";
import AwardsMapPage from "./app/pages/AboutUs.page.jsx";

const router = createBrowserRouter([
	{
		element: <AppLayout></AppLayout>,
		children: [
			{
				path: "/",
				element: <HomePage />,
			},
			{
				path: "chapters",
				element: <ChaptersPage />,
			},
			{
				path: "chapters/:chapterSlug",
				element: <ChapterPage />,
			},
			{
				path: "team",
				element: <TeamPage />,
			},
			{
				path: "activities",
				element: <ActivitiesPage />,
			},
			{ path: "aboutus", element: <AwardsMapPage /> },
			{
				path: "contact",
				element: <ContactPage />,
			},
			{
				path: "*",
				element: <HomePage />,
			},
		],
	},
]);
if (typeof window !== 'undefined') {
  const savedMode = localStorage.getItem('darkMode')
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
  
  if (savedMode === 'true' || (savedMode === null && prefersDark)) {
    document.documentElement.classList.add('dark')
  }
}

// Global toggle function
const savedMode = localStorage.getItem('darkMode')
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches

if (savedMode === 'true' || (savedMode === null && prefersDark)) {
  document.documentElement.classList.add('dark')
}

// Global toggle function
window.toggleDarkMode = () => {
  const html = document.documentElement
  const isDark = html.classList.contains('dark')
  
  if (isDark) {
    html.classList.remove('dark')
    localStorage.setItem('darkMode', 'false')
  } else {
    html.classList.add('dark')
    localStorage.setItem('darkMode', 'true')
  }
  
  // Force re-render for icons if needed
  window.dispatchEvent(new Event('storage'))
}
function App() {
	return <RouterProvider router={router} />;
}

export default App;
