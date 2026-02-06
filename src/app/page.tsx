import ScrollProgress from '@/features/scroll-progress/ScrollProgress'
import { CursorGlow } from '@/shared/ui/CursorGlow'
import About from '@/widgets/about/About'
import AmbientBackground from '@/widgets/ambient/AmbientBackground'
import Contact from '@/widgets/contact/Contact'
import Experience from '@/widgets/experience/Experience'
import Footer from '@/widgets/footer/Footer'
import Header from '@/widgets/header/Header'
import Hero from '@/widgets/hero/Hero'
import Projects from '@/widgets/projects/Projects'
import Skills from '@/widgets/skills/Skills'

export default function Home() {
	return (
		<div className='relative overflow-hidden'>
			<ScrollProgress />
			<CursorGlow />
			<AmbientBackground />
			<Header />
			<main className='relative z-10'>
				<Hero />
				<About />
				<Skills />
				<Projects />
				<Experience />
				<Contact />
			</main>
			<Footer />
		</div>
	)
}
