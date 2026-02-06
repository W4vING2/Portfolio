'use client'

import { m } from 'framer-motion'

export default function AmbientBackground() {
	return (
		<div className='pointer-events-none absolute inset-0 -z-10 overflow-hidden'>
			<div className='absolute left-[-10%] top-[-20%] h-160 w-160 rounded-full bg-brand-300/40 blur-[120px]' />
			<div className='absolute right-[-15%] top-[10%] h-140 w-140 rounded-full bg-brand-500/30 blur-[120px]' />
			<div className='absolute bottom-[-20%] left-[30%] h-160 w-160 rounded-full bg-sky-400/30 blur-[120px]' />
			<m.div
				className='absolute left-[15%] top-[30%] h-16 w-16 rounded-full border border-white/40 bg-white/30 backdrop-blur'
				animate={{ y: [0, -18, 0], x: [0, 14, 0] }}
				transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
			/>
			<m.div
				className='absolute right-[20%] top-[45%] h-20 w-20 rounded-3xl border border-white/30 bg-white/20 backdrop-blur'
				animate={{ y: [0, 20, 0], x: [0, -10, 0], rotate: [0, 8, 0] }}
				transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
			/>
			<m.div
				className='absolute bottom-[18%] left-[10%] h-12 w-12 rounded-full border border-white/30 bg-white/20 backdrop-blur'
				animate={{ y: [0, -14, 0], x: [0, 8, 0] }}
				transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
			/>
		</div>
	)
}
