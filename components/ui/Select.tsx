import * as React from "react"
import { cn } from "@/lib/utils"

export type SelectProps = React.SelectHTMLAttributes<HTMLSelectElement>

const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <div className="relative">
        <select
          className={cn(
            "flex h-10 w-full appearance-none rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#111318] px-3 py-2 text-sm ring-offset-background placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 dark:text-white pr-8",
            className
          )}
          ref={ref}
          {...props}
        >
          {children}
        </select>
        <span className="material-symbols-outlined absolute right-3 top-2.5 pointer-events-none text-slate-500 text-[20px]">expand_more</span>
      </div>
    )
  }
)
Select.displayName = "Select"

export { Select }
