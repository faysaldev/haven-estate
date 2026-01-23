import * as React from "react"

import { cn } from "@/lib/utils"

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "flex h-11 w-full rounded-xl border-2 border-[#235C47]/20 bg-white px-4 py-2 text-base text-[#235C47] placeholder:text-[#235C47]/50 transition-all duration-300",
        "focus:outline-none focus:border-[#235C47] focus:ring-2 focus:ring-[#235C47]/20",
        "disabled:cursor-not-allowed disabled:opacity-50 disabled:bg-[#F9F7F6]",
        "file:border-0 file:bg-[#235C47]/10 file:text-[#235C47] file:text-sm file:font-medium file:mr-4 file:px-4 file:py-2 file:rounded-lg",
        className
      )}
      {...props}
    />
  )
}

export { Input }
