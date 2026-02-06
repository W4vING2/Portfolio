'use client'

import { useProjects } from '@/entities/project/useProjects'
import { cn } from '@/shared/lib/cn'
import { stagger } from '@/shared/lib/motion'
import { Badge } from '@/shared/ui/Badge'
import { Container } from '@/shared/ui/Container'
import { GlassCard } from '@/shared/ui/GlassCard'
import { Section } from '@/shared/ui/Section'
import { SectionHeading } from '@/shared/ui/SectionHeading'
import { m } from 'framer-motion'
import Image from 'next/image'

export default function Projects() {
	const { data, isLoading, isError } = useProjects()

	return (
		<Section id='projects'>
			<Container>
				<SectionHeading
					eyebrow='Projects'
					title='Selected builds that blend performance with presence'
					description='A few projects that highlight my range across product, storytelling, and interaction design.'
					className='mb-10'
				/>

				{isLoading ? (
					<div className='grid gap-6 md:grid-cols-2'>
						{Array.from({ length: 4 }).map((_, index) => (
							<div
								key={index}
								className='h-72 rounded-3xl border border-white/30 bg-white/30 animate-pulse'
							/>
						))}
					</div>
				) : isError ? (
					<div className='rounded-3xl border border-white/30 bg-white/30 p-8 text-sm text-muted'>
						Projects are temporarily unavailable. Please check back soon.
					</div>
				) : (
					<m.div
						variants={stagger(0.15)}
						initial='hidden'
						whileInView='visible'
						viewport={{ once: true, amount: 0.2 }}
						className='grid gap-6 md:grid-cols-2'
					>
						{data?.map((project, index) => (
							<m.div
								key={project.id}
								variants={{
									hidden: { opacity: 0, y: 24 },
									visible: { opacity: 1, y: 0 },
								}}
								className={cn(index >= 2 && 'lg:col-span-2')}
							>
								<GlassCard className='group relative h-full overflow-hidden'>
									<div className='relative h-40 overflow-hidden rounded-2xl'>
										<Image
											src={project.image}
											alt={project.title}
											fill
											className='object-cover transition duration-700 group-hover:scale-105'
										/>
										<div className='absolute inset-0 bg-linear-to-t from-black/60 via-black/0 to-transparent opacity-70' />
										<span className='absolute left-4 top-4 rounded-full border border-white/30 bg-white/30 px-3 py-1 text-xs text-white/90 backdrop-blur'>
											{project.year}
										</span>
									</div>

									<div className='mt-6 flex flex-col gap-4'>
										<div className='flex items-start justify-between gap-4'>
											<div>
												<h3 className='text-lg font-semibold text-foreground'>
													{project.title}
												</h3>
												<p className='text-sm text-muted'>
													{project.description}
												</p>
											</div>
										</div>

										<div className='flex flex-wrap gap-2'>
											{project.tags.map(tag => (
												<Badge key={tag}>{tag}</Badge>
											))}
										</div>

										<div className='flex flex-wrap gap-3 pt-2'>
											<a
												href={project.liveUrl}
												className='rounded-full border border-white/40 bg-white/40 px-4 py-2 text-xs font-semibold text-foreground/80 transition hover:-translate-y-0.5 hover:bg-white/70 dark:border-white/10 dark:bg-white/10'
												target='_blank'
												rel='noreferrer'
											>
												Live Demo
											</a>
											<a
												href={project.repoUrl}
												className='rounded-full border border-white/40 bg-white/20 px-4 py-2 text-xs font-semibold text-foreground/80 transition hover:-translate-y-0.5 hover:bg-white/60 dark:border-white/10 dark:bg-white/5'
												target='_blank'
												rel='noreferrer'
											>
												GitHub
											</a>
										</div>
									</div>
								</GlassCard>
							</m.div>
						))}
					</m.div>
				)}
			</Container>
		</Section>
	)
}
