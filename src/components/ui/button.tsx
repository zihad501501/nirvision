import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "btn-base",
  {
    variants: {
      variant: {
        default: "btn-primary",
        gold: "btn-gold",
        secondary: "btn-secondary",
        ghost: "btn-ghost",
        "ghost-neutral": "btn-ghost-neutral",
        danger: "btn-danger",
        "danger-ghost": "btn-danger-ghost",
        outline: "btn-secondary",
        link: "text-jade-600 underline-offset-4 hover:underline",
        destructive: "btn-danger",
      },
      size: {
        default: "btn-md",
        sm: "btn-sm",
        lg: "btn-lg",
        xl: "btn-xl",
        "icon-sm": "btn-icon-sm",
        icon: "btn-icon-md",
        "icon-lg": "btn-icon-lg",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button, buttonVariants }
