'use client'

import { m, useScroll, useSpring } from 'framer-motion'

export default function ScrollProgress() {
	const { scrollYProgress } = useScroll()
	const scaleX = useSpring(scrollYProgress, {
		stiffness: 120,
		damping: 20,
		mass: 0.2,
	})

	return (
		<m.div
			className='fixed left-0 right-0 top-0 z-50 h-0.75 origin-left bg-brand-500/80 backdrop-blur'
			style={{ scaleX }}
			aria-hidden
		/>
	)
}
