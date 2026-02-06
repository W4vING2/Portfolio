import type { SkillCategory } from './types'

const icon = (slug: string) => `https://cdn.simpleicons.org/${slug}`

const coloredIcon = (slug: string, color: string) =>
	`https://cdn.simpleicons.org/${slug}/${color}`

export const skillCategories: SkillCategory[] = [
	{
		title: 'JavaScript Core',
		description: 'Modern UI engineering with performance and polish.',
		skills: [
			{ name: 'Next.js', level: 76, iconUrl: icon('nextdotjs') },
			{ name: 'TypeScript', level: 85, iconUrl: icon('typescript') },
			{ name: 'JavaScript', level: 88, iconUrl: icon('javascript') },
			{ name: 'React', level: 88, iconUrl: icon('react') },
		],
	},
	{
		title: 'Design & Style',
		description: 'Reliable state, fast data flows, and smart caching.',
		skills: [
			{ name: 'CSS', level: 90, iconUrl: coloredIcon('css', '663399') },
			{ name: 'Tailwind CSS', level: 96, iconUrl: icon('tailwindcss') },
			{ name: 'HTML', level: 96, iconUrl: icon('html5') },
			{ name: 'Framer Motion', level: 82, iconUrl: icon('framer') },
		],
	},
	{
		title: 'Frontend Frameworks',
		description: 'Navigation, transitions, and kinetic UI detail.',
		skills: [
			{ name: 'React Router', level: 83, iconUrl: icon('reactrouter') },
			{ name: 'Zustand', level: 88, iconUrl: '/zustand.svg' },
			{ name: 'React Query', level: 72, iconUrl: icon('reactquery') },
			{ name: 'Axios', level: 92, iconUrl: coloredIcon('axios', '5A29E4') },
			{ name: 'React Hook Form', level: 90, iconUrl: icon('reacthookform') },
		],
	},
]
