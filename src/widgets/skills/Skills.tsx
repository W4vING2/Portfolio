'use client'

import { skillCategories } from '@/entities/skill/data'
import { stagger } from '@/shared/lib/motion'
import { Container } from '@/shared/ui/Container'
import { GlassCard } from '@/shared/ui/GlassCard'
import { Section } from '@/shared/ui/Section'
import { SectionHeading } from '@/shared/ui/SectionHeading'
import { m } from 'framer-motion'

export default function Skills() {
	return (
		<Section id='skills'>
			<Container>
				<SectionHeading
					eyebrow='Skills'
					title='A toolkit built for speed, clarity, and motion'
					description='Crafted to deliver premium UI with clean architecture and reliable state.'
					className='mb-10'
				/>
				<m.div
					variants={stagger(0.12)}
					initial='hidden'
					whileInView='visible'
					viewport={{ once: true, amount: 0.2 }}
					className='grid gap-6 lg:grid-cols-3'
				>
					{skillCategories.map(category => (
						<m.div
							key={category.title}
							variants={{
								hidden: { opacity: 0, y: 20 },
								visible: { opacity: 1, y: 0 },
							}}
						>
							<GlassCard>
								<div className='flex flex-col gap-2'>
									<h3 className='text-lg font-semibold text-foreground'>
										{category.title}
									</h3>
									<p className='text-sm text-muted'>{category.description}</p>
								</div>
								<div className='mt-6 grid gap-4'>
									{category.skills.map(skill => (
										<div key={skill.name} className='grid gap-2'>
											<div className='flex items-center justify-between text-sm'>
												<span className='flex items-center gap-2 font-medium text-foreground'>
													<span className='flex h-8 w-8 items-center justify-center rounded-xl border border-white/30 bg-white/40 dark:border-white/10 dark:bg-white/10'>
														<img
															src={skill.iconUrl}
															alt={`${skill.name} logo`}
															className='h-5 w-5 opacity-90'
															loading='lazy'
															decoding='async'
														/>
													</span>
													{skill.name}
												</span>
												<span className='text-xs text-muted'>
													{skill.level}%
												</span>
											</div>
											<div className='h-2 w-full rounded-full bg-white/40 dark:bg-white/5'>
												<m.div
													className='h-2 rounded-full bg-linear-to-r from-brand-400 to-brand-600'
													initial={{ width: 0 }}
													whileInView={{ width: `${skill.level}%` }}
													viewport={{ once: true }}
													transition={{ duration: 0.8, ease: 'easeOut' }}
												/>
											</div>
										</div>
									))}
								</div>
							</GlassCard>
						</m.div>
					))}
				</m.div>
			</Container>
		</Section>
	)
}
