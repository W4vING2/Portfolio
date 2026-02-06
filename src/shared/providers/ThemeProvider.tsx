"use client";

import { useEffect } from "react";
import { useThemeStore } from "@/shared/store/theme";
import { useMounted } from "@/shared/hooks/useMounted";

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const theme = useThemeStore((state) => state.theme);
  const mounted = useMounted();

  useEffect(() => {
    if (!mounted) return;
    const root = document.documentElement;
    root.classList.toggle("dark", theme === "dark");
    root.style.colorScheme = theme;
    root.setAttribute("data-theme", theme);
  }, [theme, mounted]);

  return <>{children}</>;
}
