'use client'

import { profile } from '@/entities/profile/data'
import { Container } from '@/shared/ui/Container'
import { GlassCard } from '@/shared/ui/GlassCard'
import { Section } from '@/shared/ui/Section'
import { SectionHeading } from '@/shared/ui/SectionHeading'
import { m } from 'framer-motion'
import Image from 'next/image'

export default function About() {
	return (
		<Section id='about'>
			<Container>
				<div className='grid gap-10 lg:grid-cols-[0.8fr_1.2fr]'>
					<m.div
						initial={{ opacity: 0, x: -20 }}
						whileInView={{ opacity: 1, x: 0 }}
						viewport={{ once: true, amount: 0.4 }}
						transition={{ duration: 0.6 }}
					>
						<GlassCard className='h-full'>
							<SectionHeading
								eyebrow='About'
								title='Designing experiences with clarity and depth'
								description='A short story about how I approach front-end engineering.'
							/>
							<div className='mt-6 grid gap-4 text-sm leading-7 text-muted'>
								{profile.summary.map(line => (
									<p key={line}>{line}</p>
								))}
							</div>
						</GlassCard>
					</m.div>
					<m.div
						initial={{ opacity: 0, x: 20 }}
						whileInView={{ opacity: 1, x: 0 }}
						viewport={{ once: true, amount: 0.4 }}
						transition={{ duration: 0.6 }}
						className='relative'
					>
						<div className='absolute -left-6 top-10 h-24 w-24 rounded-full border border-white/40 bg-white/30 backdrop-blur' />
						<div className='absolute bottom-4 right-6 h-16 w-16 rounded-2xl border border-white/30 bg-white/20 backdrop-blur' />
						<Image
							src='/about-card.svg'
							alt='About visual'
							width={520}
							height={380}
							className='w-full rounded-4xl border border-white/30 object-cover shadow-glass'
						/>
					</m.div>
				</div>
			</Container>
		</Section>
	)
}
