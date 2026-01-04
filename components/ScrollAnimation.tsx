"use client"

import { useEffect, useRef, useState, ReactNode } from "react"

interface ScrollAnimationProps {
  children: ReactNode
  direction?: "left" | "right"
  delay?: number
  className?: string
}

export default function ScrollAnimation({
  children,
  direction = "left",
  delay = 0,
  className = "",
}: ScrollAnimationProps) {
  const [isVisible, setIsVisible] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            setIsVisible(true)
          }, delay)
        }
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px",
      }
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current)
      }
    }
  }, [delay])

  return (
    <div
      ref={ref}
      className={`scroll-animation ${direction} ${isVisible ? "visible" : ""} ${className}`}
    >
      {children}
    </div>
  )
}

