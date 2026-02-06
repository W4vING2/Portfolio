import type { Project } from './types'

export const projects: Project[] = [
	{
		id: 'calculator',
		title: 'Calculator',
		description:
			'A simple calculator app with a clean interface and basic arithmetic functions.',
		tags: ['React.js', 'TypeScript', 'Tailwind', 'Zustand'],
		image: '/projects/project-1.png',
		liveUrl: 'https://calculator-ts-alpha.vercel.app',
		repoUrl: 'https://github.com/W4vING2/calculator-ts',
		year: '2026',
	},
	{
		id: 'airy weather',
		title: 'Airy Weather',
		description:
			'Airy Weather is a weather app with a clean interface and basic weather information.',
		tags: ['React', 'TailwindCSS', 'TypeScript', 'API'],
		image: '/projects/project-2.png',
		liveUrl: 'https://weather-app-ts-ecru.vercel.app',
		repoUrl: 'https://github.com/W4vING2/weatherApp-ts',
		year: '2026',
	},
	{
		id: 'habit flow',
		title: 'HabitFlow',
		description:
			'HabitFlow is a habit tracking app with a clean interface and basic habit tracking features.',
		tags: ['Next.js', 'TypeScript', 'TailwindCSS', 'Supabase'],
		image: '/projects/project-3.png',
		liveUrl: 'https://habit-flow-eta.vercel.app',
		repoUrl: 'https://github.com/W4vING2/HabitFlow',
		year: '2026',
	},
	{
		id: 'pulse-studio',
		title: 'Pulse Studio',
		description:
			'Creative portfolio builder with custom motion scenes and reusable blocks.',
		tags: ['TypeScript', 'React', 'Framer Motion', 'Vite'],
		image: '/projects/project-4.svg',
		liveUrl: 'https://pulse-studio.vercel.app',
		repoUrl: 'https://github.com/danilavaganov/pulse-studio',
		year: '2023',
	},
]
