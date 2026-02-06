'use client'

import ContactForm from '@/features/contact-form'
import { siteConfig } from '@/shared/config/site'
import { Container } from '@/shared/ui/Container'
import { GlassCard } from '@/shared/ui/GlassCard'
import { Section } from '@/shared/ui/Section'
import { SectionHeading } from '@/shared/ui/SectionHeading'
import { m } from 'framer-motion'

const socials = [
	{
		label: 'Telegram',
		href: siteConfig.socials.telegram,
		icon: (
			<path d='M21.5 4.5 2.9 11.8a1.2 1.2 0 0 0 .1 2.3l4.6 1.5 2 6.3c.2.6.9.8 1.4.4l3-2.4 4.8 3.5c.6.4 1.4.1 1.6-.6l3.5-16.2c.2-.9-.6-1.7-1.5-1.3Z' />
		),
	},
	{
		label: 'X',
		href: siteConfig.socials.x,
		icon: <path d='M18 3h3l-7 8 8 10h-3l-6-8-7 8H3l8-9L3 3h3l6 7 6-7Z' />,
	},
	{
		label: 'LinkedIn',
		href: siteConfig.socials.linkedin,
		icon: (
			<path d='M4 3a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm-1 6h2v12H3V9Zm6 0h2v2a3 3 0 0 1 3-2c3 0 4 2 4 5v7h-2v-6c0-2 0-4-2-4s-2 2-2 4v6H9V9Z' />
		),
	},
	{
		label: 'GitHub',
		href: siteConfig.socials.github,
		icon: (
			<path d='M12 2a10 10 0 0 0-3 19.5c.5.1.7-.2.7-.5v-2c-3 .7-4-1.5-4-1.5-.5-1.2-1.3-1.6-1.3-1.6-1.1-.7.1-.7.1-.7 1.2.1 1.9 1.2 1.9 1.2 1.1 1.9 3 1.4 3.7 1.1.1-.8.4-1.4.7-1.7-2.4-.3-5-1.2-5-5.4 0-1.2.4-2.2 1.1-3-.1-.3-.5-1.4.1-2.9 0 0 .9-.3 3 1.1a10.5 10.5 0 0 1 5.4 0c2.1-1.4 3-1.1 3-1.1.6 1.5.2 2.6.1 2.9.7.8 1.1 1.8 1.1 3 0 4.2-2.6 5.1-5 5.4.4.3.8 1 .8 2.1v3.1c0 .3.2.6.7.5A10 10 0 0 0 12 2Z' />
		),
	},
	{
		label: 'Gmail',
		href: siteConfig.email,
		icon: <path d='M4 6h16v12H4V6Zm0 0 8 6 8-6' />,
	},
]

export default function Contact() {
	return (
		<Section id='contact'>
			<Container>
				<SectionHeading
					eyebrow='Contact'
					title="Let's build something cinematic"
					description="Have a project in mind? Drop a message and I'll get back within a day."
					className='mb-10'
				/>

				<div className='grid gap-8 lg:grid-cols-[1.1fr_0.9fr]'>
					<GlassCard>
						<ContactForm />
					</GlassCard>

					<m.div
						initial={{ opacity: 0, x: 20 }}
						whileInView={{ opacity: 1, x: 0 }}
						viewport={{ once: true, amount: 0.3 }}
						transition={{ duration: 0.6 }}
						className='grid gap-6'
					>
						<GlassCard>
							<h3 className='text-lg font-semibold text-foreground'>
								Socials & Reach
							</h3>
							<p className='mt-2 text-sm text-muted'>
								Find me on social platforms or send an email.
							</p>
							<div className='mt-6 grid grid-cols-2 gap-4'>
								{socials.map(social => (
									<a
										key={social.label}
										href={social.href}
										target='_blank'
										rel='noreferrer'
										className='flex items-center gap-3 rounded-2xl border border-white/30 bg-white/40 px-4 py-3 text-sm font-medium text-foreground/80 transition hover:-translate-y-0.5 hover:bg-white/70 dark:border-white/10 dark:bg-white/10'
									>
										<svg
											viewBox='0 0 24 24'
											className='h-5 w-5'
											fill='none'
											stroke='currentColor'
											strokeWidth='1.5'
										>
											{social.icon}
										</svg>
										{social.label}
									</a>
								))}
							</div>
						</GlassCard>

						<GlassCard className='relative overflow-hidden'>
							<div className='absolute -right-10 top-0 h-32 w-32 rounded-full bg-brand-400/30 blur-[60px]' />
							<h3 className='text-lg font-semibold text-foreground'>
								Availability
							</h3>
							<p className='mt-2 text-sm text-muted'>
								Open for new projects starting in the next 2-4 weeks.
							</p>
							<div className='mt-6 flex items-center gap-3'>
								<span className='h-3 w-3 rounded-full bg-emerald-400' />
								<span className='text-sm text-foreground/80'>
									Accepting collaborations
								</span>
							</div>
						</GlassCard>
					</m.div>
				</div>
			</Container>
		</Section>
	)
}
