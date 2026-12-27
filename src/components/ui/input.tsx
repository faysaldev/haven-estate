import * as React from "react"

import { cn } from "@/lib/utils"

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "flex h-11 w-full rounded-xl border-2 border-haven-navy/20 bg-white px-4 py-2 text-base text-haven-navy placeholder:text-haven-muted transition-all duration-300",
        "focus:outline-none focus:border-glass-blue focus:ring-2 focus:ring-glass-blue/20",
        "disabled:cursor-not-allowed disabled:opacity-50 disabled:bg-haven-mist",
        "file:border-0 file:bg-haven-deep/10 file:text-haven-navy file:text-sm file:font-medium file:mr-4 file:px-4 file:py-2 file:rounded-lg",
        className
      )}
      {...props}
    />
  )
}

export { Input }
