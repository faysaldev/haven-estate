import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl text-sm font-semibold transition-all duration-300 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:ring-2 focus-visible:ring-[#235C47] focus-visible:ring-offset-2",
  {
    variants: {
      variant: {
        default: "bg-gradient-to-r from-[#235C47] to-[#1a4a38] text-white shadow-lg hover:shadow-[#235C47]/30 hover:from-[#1a4a38] hover:to-[#235C47]",
        destructive:
          "bg-red-500 text-white shadow-lg hover:bg-red-600 hover:shadow-red-500/30",
        outline:
          "border-2 border-[#235C47]/20 bg-transparent text-[#235C47] hover:bg-[#235C47] hover:text-white hover:border-[#235C47]",
        secondary:
          "bg-[#F9F7F6] text-[#235C47] shadow-sm hover:bg-[#235C47]/10",
        ghost:
          "text-[#235C47] hover:bg-[#235C47]/10",
        link: "text-[#235C47] underline-offset-4 hover:underline",
      },
      size: {
        default: "h-11 px-5 py-2",
        sm: "h-9 px-4 text-xs rounded-lg",
        lg: "h-12 px-8 text-base",
        xl: "h-14 px-10 text-base",
        icon: "size-11",
        "icon-sm": "size-9 rounded-lg",
        "icon-lg": "size-12",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot : "button"

  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
