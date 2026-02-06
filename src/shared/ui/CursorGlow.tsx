'use client'

import { useEffect, useRef } from 'react'

export function CursorGlow() {
	const ref = useRef<HTMLDivElement | null>(null)

	useEffect(() => {
		const el = ref.current
		if (!el) return

		let raf = 0
		const onMove = (event: PointerEvent) => {
			const { clientX, clientY } = event
			cancelAnimationFrame(raf)
			raf = requestAnimationFrame(() => {
				el.style.transform = `translate(${clientX - 120}px, ${clientY - 120}px)`
			})
		}

		window.addEventListener('pointermove', onMove)
		return () => {
			window.removeEventListener('pointermove', onMove)
			cancelAnimationFrame(raf)
		}
	}, [])

	return (
		<div
			ref={ref}
			className='pointer-events-none fixed left-0 top-0 z-0 h-60 w-60 rounded-full bg-brand-400/20 blur-[80px] transition-transform duration-75'
			aria-hidden
		/>
	)
}
