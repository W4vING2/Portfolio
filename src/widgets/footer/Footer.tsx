'use client'

import { siteConfig } from '@/shared/config/site'
import { Container } from '@/shared/ui/Container'

export default function Footer() {
	return (
		<footer className='border-t border-white/30 bg-white/40 py-10 text-sm text-muted backdrop-blur dark:border-white/10 dark:bg-white/5'>
			<Container className='flex flex-col gap-6 md:flex-row md:items-center md:justify-between'>
				<div className='flex flex-col gap-2'>
					<span className='text-foreground/80'>
						Copyright {new Date().getFullYear()} {siteConfig.name}
					</span>
					<span className='text-xs text-muted'>
						Crafted with Next.js 15, TypeScript, Tailwind, and Motion.
					</span>
				</div>
				<div className='flex flex-wrap gap-4'>
					<a
						href={siteConfig.socials.github}
						className='transition hover:text-foreground'
					>
						GitHub
					</a>
					<a
						href={siteConfig.socials.linkedin}
						className='transition hover:text-foreground'
					>
						LinkedIn
					</a>
					<a href='#top' className='transition hover:text-foreground'>
						Back to top
					</a>
				</div>
			</Container>
		</footer>
	)
}
