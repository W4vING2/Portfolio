'use client'

import { profile } from '@/entities/profile/data'
import { Badge } from '@/shared/ui/Badge'
import { Button } from '@/shared/ui/Button'
import { Container } from '@/shared/ui/Container'
import { m, useScroll, useTransform } from 'framer-motion'
import Image from 'next/image'
import { useEffect, useState } from 'react'

export default function Hero() {
	const { scrollYProgress } = useScroll()
	const y = useTransform(scrollYProgress, [0, 0.4], [0, -120])
	const [typed, setTyped] = useState('')

	useEffect(() => {
		let index = 0
		const text = profile.tagline
		const interval = window.setInterval(() => {
			index += 1
			setTyped(text.slice(0, index))
			if (index >= text.length) {
				window.clearInterval(interval)
			}
		}, 40)

		return () => {
			window.clearInterval(interval)
		}
	}, [])

	return (
		<section id='top' className='relative overflow-hidden pb-24 pt-16'>
			<Container className='relative'>
				<div className='grid items-center gap-12 lg:grid-cols-[1.2fr_0.8fr]'>
					<div className='flex flex-col gap-6'>
						<Badge className='w-fit'>{profile.role}</Badge>
						<m.h1
							initial={{ opacity: 0, y: 30 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.8 }}
							className='text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-6xl'
						>
							{profile.name}
							<span className='block bg-linear-to-r from-brand-400 via-brand-500 to-sky-400 bg-clip-text text-transparent'>
								{typed}
								<span className='typing-caret' aria-hidden>
									|
								</span>
							</span>
						</m.h1>
						<p className='max-w-xl text-base leading-7 text-muted'>
							{profile.location}. I design and build high-impact web products
							with a focus on motion, clarity, and performance.
						</p>
						<div className='flex flex-wrap items-center gap-4'>
							<Button href='#contact'>Contact Me</Button>
							<a
								href='/resume.pdf'
								download
								className='inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/30 px-6 py-3 text-sm font-semibold text-foreground transition hover:-translate-y-0.5 hover:bg-white/60 dark:border-white/10 dark:bg-white/10'
							>
								Download Resume
							</a>
						</div>
						<div className='grid grid-cols-3 gap-4 pt-6'>
							{profile.highlights.map(item => (
								<div
									key={item.label}
									className='rounded-2xl border border-white/30 bg-white/30 p-4 text-center text-xs font-semibold text-foreground/80 backdrop-blur dark:border-white/10 dark:bg-white/5'
								>
									<span className='block text-2xl text-foreground'>
										{item.value}
									</span>
									{item.label}
								</div>
							))}
						</div>
					</div>

					<m.div
						style={{ y }}
						className='relative flex items-center justify-center'
					>
						<div className='absolute -z-10 h-72 w-72 rounded-full bg-brand-400/30 blur-[80px]' />
						<div className='relative'>
							<div className='absolute -left-6 -top-6 h-20 w-20 rounded-3xl border border-white/30 bg-white/30 backdrop-blur animate-float' />
							<div className='absolute -bottom-6 -right-8 h-24 w-24 rounded-full border border-white/30 bg-white/20 backdrop-blur animate-float-slow' />
							<Image
								src='/avatar.svg'
								alt='Danila Vaganov portrait'
								width={360}
								height={420}
								priority
								className='h-90 w-[320px] rounded-[2.5rem] border border-white/30 object-cover shadow-glass'
							/>
						</div>
					</m.div>
				</div>
			</Container>
		</section>
	)
}
