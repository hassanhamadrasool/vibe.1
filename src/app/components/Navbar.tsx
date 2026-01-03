import React from 'react'
import Link from 'next/link'
const Navbar = () => {
  return (
    <div>
      <pre>
        <Link href="/">HOME</Link> <Link href="/about">ABOUT</Link> <Link href="/contact">CONTACT</Link>
      </pre>
    </div>
  )
}

export default Navbar
