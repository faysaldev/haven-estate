import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-medium transition-all duration-300 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:ring-2 focus-visible:ring-glass-blue focus-visible:ring-offset-2",
  {
    variants: {
      variant: {
        default: "bg-haven-action hover:bg-haven-navy text-white",
        destructive:
          "bg-red-500 text-white shadow-lg hover:bg-red-600 hover:shadow-red-500/30",
        outline:
          "border-2 border-haven-navy/20 bg-transparent text-haven-navy hover:bg-haven-action hover:text-white hover:border-haven-action",
        secondary:
          "bg-haven-mist text-haven-navy shadow-sm hover:bg-haven-deep/10",
        ghost:
          "text-haven-navy hover:bg-haven-deep/10",
        link: "text-haven-navy underline-offset-4 hover:underline",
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
