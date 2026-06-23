"use client"
import { usePathname } from 'next/navigation'
import React from 'react'

function Navbar() {
    const pathname=usePathname()
  return (
    <div>
      <h1>You are in {pathname}</h1>
    </div>
  )
}

export default Navbar
