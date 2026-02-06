'use client'

import { useMounted } from '@/shared/hooks/useMounted'
import { cn } from '@/shared/lib/cn'
import { useThemeStore } from '@/shared/store/theme'
import { m } from 'framer-motion'

export default function ThemeToggle({ className }: { className?: string }) {
	const theme = useThemeStore(state => state.theme)
	const toggle = useThemeStore(state => state.toggle)
	const mounted = useMounted()

	return (
		<m.button
			type='button'
			onClick={toggle}
			aria-label='Toggle theme'
			className={cn(
				'relative flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-white/30 text-foreground shadow-glass backdrop-blur transition',
				'hover:-translate-y-0.5 hover:border-white/60 hover:bg-white/50',
				'dark:border-white/10 dark:bg-white/10 dark:hover:bg-white/20',
				className,
			)}
			whileTap={{ scale: 0.95 }}
		>
			<m.span
				key={mounted ? theme : 'placeholder'}
				initial={{ opacity: 0, rotate: -30, scale: 0.8 }}
				animate={{ opacity: 1, rotate: 0, scale: 1 }}
				transition={{ duration: 0.25 }}
				className='flex h-5 w-5 items-center justify-center'
			>
				{theme === 'dark' ? (
					<svg
						aria-hidden
						viewBox='0 0 24 24'
						className='h-5 w-5'
						fill='none'
						stroke='currentColor'
						strokeWidth='1.6'
					>
						<path
							d='M21 14.5A8.5 8.5 0 1 1 9.5 3 7 7 0 0 0 21 14.5Z'
							strokeLinecap='round'
							strokeLinejoin='round'
						/>
					</svg>
				) : (
					<svg
						aria-hidden
						viewBox='0 0 24 24'
						className='h-5 w-5'
						fill='none'
						stroke='currentColor'
						strokeWidth='1.6'
					>
						<circle cx='12' cy='12' r='4' />
						<path
							d='M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4'
							strokeLinecap='round'
						/>
					</svg>
				)}
			</m.span>
		</m.button>
	)
}
