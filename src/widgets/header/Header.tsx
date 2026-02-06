'use client'

import ThemeToggle from '@/features/theme-toggle/ThemeToggle'
import { siteConfig } from '@/shared/config/site'
import { Container } from '@/shared/ui/Container'
import { Logo } from '@/shared/ui/Logo'
import { m } from 'framer-motion'

export default function Header() {
	return (
		<m.header
			initial={{ y: -20, opacity: 0 }}
			animate={{ y: 0, opacity: 1 }}
			transition={{ duration: 0.6 }}
			className='sticky top-0 z-40 border-b border-white/30 bg-white/60 backdrop-blur-xl dark:border-white/10 dark:bg-slate-950/40'
		>
			<Container className='flex items-center justify-between gap-4 py-4'>
				<a href='#top' className='transition hover:opacity-80'>
					<Logo />
				</a>
				<nav className='hidden items-center gap-6 md:flex' aria-label='Main'>
					{siteConfig.nav.map(item => (
						<a
							key={item.href}
							href={item.href}
							className='text-sm font-medium text-foreground/70 transition hover:text-foreground'
						>
							{item.label}
						</a>
					))}
				</nav>
				<div className='flex items-center gap-3'>
					<a
						href='#contact'
						className='hidden rounded-full border border-white/40 bg-white/40 px-4 py-2 text-xs font-semibold text-foreground/80 transition hover:-translate-y-0.5 hover:bg-white/70 dark:border-white/10 dark:bg-white/10 md:inline-flex'
					>
						Let's talk
					</a>
					<ThemeToggle />
				</div>
			</Container>
			<div className='flex gap-3 overflow-x-auto px-5 pb-3 md:hidden'>
				{siteConfig.nav.map(item => (
					<a
						key={item.href}
						href={item.href}
						className='whitespace-nowrap rounded-full border border-white/30 bg-white/30 px-3 py-1 text-xs font-semibold text-foreground/80 backdrop-blur transition hover:bg-white/60 dark:border-white/10 dark:bg-white/10'
					>
						{item.label}
					</a>
				))}
			</div>
		</m.header>
	)
}
