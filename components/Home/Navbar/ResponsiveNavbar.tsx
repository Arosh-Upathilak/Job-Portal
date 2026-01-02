'use client'
import React,{useState} from 'react'
import Navbar from './Navbar'
import MobileNavbar from './MobileNavbar'

const ResponsiveNavbar = () => {
  const [showNav,setShowNav] = useState(false)
  const openNavHadler=()=>setShowNav(true)
  const CloseNavHadler=()=>setShowNav(false)

  return (
    <div>
      <Navbar openNav={openNavHadler}/>
      <MobileNavbar showNav={showNav} closeNav={CloseNavHadler}/>
    </div>
  )
}

export default ResponsiveNavbar
