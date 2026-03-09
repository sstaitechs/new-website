"use client"

import { Button } from "@/components/ui/button"

export function TalkToAIButton({ onClick, ...props }: React.ComponentProps<typeof Button>) {
  return (
    <Button
      {...props}
      onClick={(e) => {
        onClick?.(e)
        window.dispatchEvent(new CustomEvent("openAIChat"))
      }}
    />
  )
}
