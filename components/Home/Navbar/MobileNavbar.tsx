import { NavLinks } from '@/constant/constant'
import { MobileNavPros } from '@/constant/type'
import Link from 'next/link'
import React from 'react'
import { CgClose } from 'react-icons/cg'

const MobileNavbar = ({showNav,closeNav} : MobileNavPros) => {
  const navOpen = showNav ? 'translate-x-0':'translate-x-[100%]'
  return (
    <div>
      {/* Overlay */}
      <div className={`fixed ${navOpen} inset-0 transform transition-all right-0 duration-500 z-50 bg-black/50  w-full h-screen`}>
          {/* NavLinks  */}
          <div className={`text-white ${navOpen} fixed  justify-center flex flex-col h-full transform transition-all duration-500 delay-300 w-[80%] sm:w-[60%] bg-cyan-800 space-y-6  right-0`} >
            {NavLinks.map((link) =>{
              return(
                  <Link key={link.id} href={link.url} ><p className='text-white w-fit text-xl ml-12 border-b-[1.5px] pb-1 border-white sm:text-[30px]'>{link.label}</p></Link>
              )
            })}
            {/*Close icons */}
            <CgClose onClick={closeNav} className='absolute top-[0.7rem] right-[1.4rem] sm:w-8 sm:h-8 w-6 h-6 text-white cursor-pointer'/>
          </div>
      </div>
    </div>
  )
}

export default MobileNavbar
