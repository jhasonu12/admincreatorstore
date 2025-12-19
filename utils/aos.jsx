'use client'
import { useEffect } from 'react'
import AOS from 'aos'
import { usePathname } from 'next/navigation'

export default function Aoscompo({ children, duration = 800, once = false }) {
  const pathname = usePathname()

  useEffect(() => {
    AOS.init({ duration, once })
  }, [duration, once])

  // refresh AOS measurements when the route changes
  useEffect(() => {
    AOS.refresh()
  }, [pathname])

  return <div>{children}</div>
}
