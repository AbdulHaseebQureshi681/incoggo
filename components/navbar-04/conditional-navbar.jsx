"use client"

import { usePathname } from 'next/navigation'
import Navbar04Page from './navbar-04'

export default function ConditionalNavbar() {
  const pathname = usePathname()
  const isChatPage = pathname === '/chat'
  
  return <Navbar04Page isSticky={!isChatPage} />
}
