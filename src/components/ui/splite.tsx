import * as React from "react"
import { cn } from "@/lib/utils"
 
interface SpliteProps extends React.HTMLAttributes<HTMLDivElement> {
  left: React.ReactNode
  right: React.ReactNode
  ratio?: number // 0–1, defaults to 0.5
}
 
export function Splite({
  left,
  right,
  ratio = 0.5,
  className,
  ...props
}: SpliteProps) {
  const leftPercent = `${ratio * 100}%`
  const rightPercent = `${(1 - ratio) * 100}%`
 
  return (
    <div className={cn("flex w-full", className)} {...props}>
      <div style={{ width: leftPercent }} className="overflow-hidden">
        {left}
      </div>
      <div style={{ width: rightPercent }} className="overflow-hidden">
        {right}
      </div>
    </div>
  )
}
