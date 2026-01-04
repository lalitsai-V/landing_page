"use client"

import { usePathname } from "next/navigation"
import { useEffect, useState, useRef, ReactNode } from "react"

interface PageTransitionProps {
  children: ReactNode
}

export default function PageTransition({ children }: PageTransitionProps) {
  const pathname = usePathname()
  const [displayChildren, setDisplayChildren] = useState(children)
  const [isAnimating, setIsAnimating] = useState(false)
  const prevPathnameRef = useRef(pathname)
  const timeoutRef = useRef<NodeJS.Timeout | null>(null)

  useEffect(() => {
    if (pathname && pathname !== prevPathnameRef.current) {
      // Start exit animation
      setIsAnimating(true)
      
      // Clear any existing timeout
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
      }
      
      // After exit animation, update content and start enter animation
      timeoutRef.current = setTimeout(() => {
        setDisplayChildren(children)
        prevPathnameRef.current = pathname
        
        // Small delay before starting enter animation
        setTimeout(() => {
          setIsAnimating(false)
        }, 10)
      }, 300) // Exit animation duration

      return () => {
        if (timeoutRef.current) {
          clearTimeout(timeoutRef.current)
        }
      }
    } else {
      // Initial load or same pathname
      setDisplayChildren(children)
      setIsAnimating(false)
    }
  }, [pathname, children])

  return (
    <div className={`page-transition ${isAnimating ? "animating" : ""}`}>
      {displayChildren}
    </div>
  )
}

