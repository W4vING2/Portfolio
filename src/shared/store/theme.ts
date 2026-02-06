import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { IThemeState } from './theme.types'

export const useThemeStore = create<IThemeState>()(
	persist(
		(set, get) => ({
			theme: 'light',
			setTheme: theme => set({ theme }),
			toggle: () => {
				const next = get().theme === 'light' ? 'dark' : 'light'
				set({ theme: next })
			},
		}),
		{
			name: 'dv-theme',
		},
	),
)
