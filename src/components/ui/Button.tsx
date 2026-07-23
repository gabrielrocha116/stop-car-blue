"use client";

import { forwardRef } from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full font-heading font-semibold tracking-wide transition-transform duration-300 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg disabled:pointer-events-none disabled:opacity-50 active:scale-[0.97]",
  {
    variants: {
      variant: {
        primary:
          "bg-accent text-black shadow-[0_0_0_1px_rgba(255,106,32,0.4),0_8px_30px_-8px_rgba(255,106,32,0.65)] hover:shadow-[0_0_0_1px_rgba(255,106,32,0.6),0_12px_40px_-6px_rgba(255,106,32,0.85)] before:absolute before:inset-0 before:-translate-x-full before:bg-gradient-to-r before:from-transparent before:via-white/40 before:to-transparent before:transition-transform before:duration-700 before:ease-out before:content-[''] hover:before:translate-x-full",
        outline:
          "border border-white/20 bg-white/[0.03] text-fg backdrop-blur-sm hover:border-accent/60 hover:bg-white/[0.06]",
        ghost: "text-fg-muted hover:text-fg",
        whatsapp:
          "bg-[#25D366] text-black shadow-[0_8px_30px_-8px_rgba(37,211,102,0.65)] hover:shadow-[0_12px_40px_-6px_rgba(37,211,102,0.85)]",
      },
      size: {
        default: "h-12 px-6 text-sm",
        lg: "h-14 px-8 text-base",
        sm: "h-10 px-4 text-sm",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, children, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      >
        {children}
      </Comp>
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
