import * as React from "react"

import { cn } from "@/lib/utils"

const Textarea = React.forwardRef(({ className, ...props }, ref) => {
  return (
    (<textarea
      className={cn(
        "flex w-full rounded-xl border border-foreground/10 bg-foreground/[0.04] px-4 py-2 text-base text-foreground backdrop-blur transition-all placeholder:text-muted-foreground/70 focus-visible:outline-none focus-visible:border-brand/60 focus-visible:ring-4 focus-visible:ring-brand/15 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm min-h-[110px] py-3",
        className
      )}
      ref={ref}
      {...props} />)
  );
})
Textarea.displayName = "Textarea"

export { Textarea }
