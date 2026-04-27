import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 shrink-0 outline-none focus-visible:ring-2 focus-visible:ring-accent-gold/70",
  {
    variants: {
      variant: {
        default:
          "bg-accent-red text-white shadow-[0_10px_30px_rgba(255,67,67,0.35)] hover:-translate-y-0.5 hover:bg-[#ff5656]",
        gold:
          "bg-accent-gold text-black shadow-[0_10px_30px_rgba(215,163,43,0.35)] hover:-translate-y-0.5 hover:bg-[#e2b443]",
        outline:
          "border border-white/15 bg-white/5 text-foreground hover:border-accent-gold/60 hover:bg-white/10",
        ghost: "text-foreground/80 hover:bg-white/6 hover:text-foreground",
      },
      size: {
        default: "h-11 px-5",
        sm: "h-9 px-4 text-xs",
        lg: "h-12 px-6 text-base",
        icon: "size-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
  }) {
  const Comp = asChild ? Slot : "button";

  return (
    <Comp
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Button, buttonVariants };
