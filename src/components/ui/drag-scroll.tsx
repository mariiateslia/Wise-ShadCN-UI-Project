"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

type DragScrollProps = React.ComponentProps<"div">

export function DragScroll({ className, children, ...props }: DragScrollProps) {
  const containerRef = React.useRef<HTMLDivElement>(null)
  const isDraggingRef = React.useRef(false)
  const startXRef = React.useRef(0)
  const startScrollLeftRef = React.useRef(0)

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    const container = containerRef.current
    if (!container) return

    isDraggingRef.current = true
    startXRef.current = event.clientX
    startScrollLeftRef.current = container.scrollLeft
    container.setPointerCapture(event.pointerId)
  }

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const container = containerRef.current
    if (!container || !isDraggingRef.current) return

    const deltaX = event.clientX - startXRef.current
    container.scrollLeft = startScrollLeftRef.current - deltaX
  }

  const handlePointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    const container = containerRef.current
    if (!container) return

    isDraggingRef.current = false
    if (container.hasPointerCapture(event.pointerId)) {
      container.releasePointerCapture(event.pointerId)
    }
  }

  return (
    <div
      ref={containerRef}
      className={cn("cursor-grab active:cursor-grabbing select-none", className)}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      {...props}
    >
      {children}
    </div>
  )
}
