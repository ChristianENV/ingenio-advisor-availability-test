"use client"

import { useSyncExternalStore } from "react"
import { Monitor, Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { cn } from "@/lib/utils"

const themes = [
  { value: "light", label: "Light", icon: Sun },
  { value: "dark", label: "Dark", icon: Moon },
  { value: "system", label: "System", icon: Monitor },
] as const

function subscribe() {
  return () => {}
}

/**
 * Accessible light / dark / system selector for the live-status header.
 * useSyncExternalStore avoids a hydration mismatch without an effect-based mount flag.
 */
export function ThemeToggle() {
  const { theme, setTheme, resolvedTheme } = useTheme()
  const mounted = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  )

  const current = themes.find((entry) => entry.value === theme) ?? themes[2]
  const TriggerIcon = !mounted
    ? Monitor
    : theme === "system"
      ? Monitor
      : resolvedTheme === "dark"
        ? Moon
        : Sun

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          type="button"
          variant="outline"
          size="icon"
          className={cn(
            "text-header-foreground size-9 shrink-0 border-white/15 bg-white/5",
            "hover:text-header-foreground hover:bg-white/10",
            "focus-visible:ring-teal-bright/60 focus-visible:ring-offset-0",
          )}
          aria-label={`Theme: ${current.label}. Change color theme`}
        >
          <TriggerIcon className="size-4" aria-hidden="true" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-40">
        {themes.map(({ value, label, icon: Icon }) => {
          const selected = mounted && theme === value
          return (
            <DropdownMenuItem
              key={value}
              onClick={() => setTheme(value)}
              className={cn(selected && "bg-accent text-accent-foreground")}
              aria-current={selected ? "true" : undefined}
            >
              <Icon className="size-4" aria-hidden="true" />
              <span>{label}</span>
              {selected ? (
                <span className="text-muted-foreground ml-auto text-xs">Selected</span>
              ) : null}
            </DropdownMenuItem>
          )
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
