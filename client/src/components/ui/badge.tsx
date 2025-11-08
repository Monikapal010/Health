import * as React from "react"
import { cn } from "@/lib/utils"

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement> {
  variant?:
    | "default"
    | "secondary"
    | "success"
    | "warning"
    | "destructive"
    | "outline"
}

const Badge = React.forwardRef<HTMLDivElement, BadgeProps>(
  ({ className, variant = "default", ...props }, ref) => {
    return (
      <div
        className={cn(
          "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
          variant === "default" &&
            "bg-primary hover:bg-primary/80 border-primary text-primary-foreground",
          variant === "secondary" &&
            "bg-secondary hover:bg-secondary/80 border-secondary text-secondary-foreground",
          variant === "success" &&
            "bg-green-500 hover:bg-green-600 border-green-500 text-white",
          variant === "warning" &&
            "bg-yellow-500 hover:bg-yellow-600 border-yellow-500 text-white",
          variant === "destructive" &&
            "bg-destructive hover:bg-destructive/80 border-destructive text-destructive-foreground",
          variant === "outline" && "text-foreground",
          className
        )}
        ref={ref}
        {...props}
      />
    )
  }
)
Badge.displayName = "Badge"

export { Badge }