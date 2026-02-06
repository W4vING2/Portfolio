'use client'

import { experiences } from '@/entities/experience/data'
import { Container } from '@/shared/ui/Container'
import { GlassCard } from '@/shared/ui/GlassCard'
import { Section } from '@/shared/ui/Section'
import { SectionHeading } from '@/shared/ui/SectionHeading'
import { m } from 'framer-motion'

export default function Experience() {
	return (
		<Section id='experience'>
			<Container>
				<SectionHeading
					eyebrow='Experience'
					title='Building premium frontend experiences'
					description='A quick look at the roles and collaborations that shaped my focus on motion-driven UX.'
					className='mb-10'
				/>

				<div className='relative grid gap-6'>
					<div className='absolute left-4 top-2 h-full w-px bg-linear-to-b from-brand-400/80 via-white/40 to-transparent md:left-8' />
					{experiences.map((item, index) => (
						<m.div
							key={item.role}
							initial={{ opacity: 0, y: 20 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true, amount: 0.3 }}
							transition={{ duration: 0.5, delay: index * 0.1 }}
							className='relative pl-12 md:pl-20'
						>
							<div className='absolute left-2 top-6 h-5 w-5 rounded-full border border-white/60 bg-brand-400 shadow-glow md:left-6' />
							<GlassCard>
								<div className='flex flex-wrap items-center justify-between gap-2'>
									<div>
										<h3 className='text-lg font-semibold text-foreground'>
											{item.role}
										</h3>
										<p className='text-sm text-muted'>{item.company}</p>
									</div>
									<span className='text-xs font-semibold uppercase tracking-[0.2em] text-brand-500'>
										{item.period}
									</span>
								</div>
								<ul className='mt-4 grid gap-2 text-sm text-muted'>
									{item.summary.map(line => (
										<li key={line} className='flex gap-2'>
											<span className='mt-2 h-1.5 w-1.5 rounded-full bg-brand-400' />
											<span>{line}</span>
										</li>
									))}
								</ul>
							</GlassCard>
						</m.div>
					))}
				</div>
			</Container>
		</Section>
	)
}
