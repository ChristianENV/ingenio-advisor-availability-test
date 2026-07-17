"use client"

import { ThemeProvider } from "@/components/theme-provider"

/**
 * Client providers for the App Router tree.
 * Theme is controlled solely by next-themes (class strategy).
 */
export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
    >
      {children}
    </ThemeProvider>
  )
}
