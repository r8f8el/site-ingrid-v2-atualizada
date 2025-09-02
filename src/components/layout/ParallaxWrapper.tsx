"use client"

import { ParallaxProvider } from "react-scroll-parallax"
import { ReactNode } from "react"

export function ParallaxWrapper({ children }: { children: ReactNode }) {
  return (
    <ParallaxProvider>
      {children}
    </ParallaxProvider>
  )
}