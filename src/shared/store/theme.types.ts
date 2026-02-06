export type ThemeMode = 'light' | 'dark'

export interface IThemeState {
	theme: ThemeMode
	setTheme: (theme: ThemeMode) => void
	toggle: () => void
}
