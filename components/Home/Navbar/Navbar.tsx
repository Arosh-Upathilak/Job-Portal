'use client';
import React,{useState, useEffect} from "react";
import { LuNetwork } from "react-icons/lu";
import { NavLinks } from "@/constant/constant";
import Link from "next/link";
import { HiBars3BottomRight } from "react-icons/hi2";
import { NavBarProps } from "@/constant/type";
import ThemeToggler from "@/components/Helper/ThemeToggler";


const Navbar = ({ openNav }: NavBarProps) => {
  const [navBg, setNavBg] = useState(false);

  useEffect(()=>{
    const hadler=()=>{
      if(window.scrollY >=90) setNavBg(true);
      if(window.scrollY <90) setNavBg(false);
    }

    window.addEventListener('scroll',hadler);

    return ()=>{
      window.removeEventListener('scroll',hadler);
    }
  },[])
  return (
  <div className={`transition-all duration-200 h-[12vh] fixed w-full z-50 ${navBg ? 'bg-white dark:bg-gray-900 shadow-md' : 'fixed'}`} >
      <div className="flex items-center h-full justify-between w-[92%] mx-auto">
        <div className="flex items-center sm:space-x-20">
          {/*Logo*/}
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-cyan-800 dark:bg-white rounded-full flex items-center justify-center flex-col">
              <LuNetwork className="w-5 h-5 text-white dark:text-black" />
            </div>
            <h1 className="text-xl hidden sm:block md:text-2xl text-cyan-800 dark:text-white font-bold ">
              DevHire
            </h1>
          </div>

          {/*Nav Links*/}
          <div className="hidden lg:flex items-center space-x-10">
            {NavLinks.map((link, index) => {
              return (
                <Link
                  key={index}
                  href={link.url}
                  className="text-base hover:text-cyan-700 dark:hover:text-cyan-200 dark:text-white font-medium transition-all duration-200"
                >
                  {link.label}
                </Link>
              );
            })}
          </div>
        </div>

        {/*Button*/}
        <div className="flex items-center space-x-4">
          <button className="px-8 py-2.5 text-xs sm:text-sm rounded-lg cursor-pointer bg-gray-100 dark:bg-gray-700 hover:bg-gray-600 dark:hover:bg-gray-900 transition-all duration-300 ">
            Login / Register
          </button>
          {/*Job post button*/}
          <button className="px-8 py-2.5 text-sm hidden sm:block rounded-lg cursor-pointer bg-cyan-700 hover:bg-cyan-900 transition-all duration-300 text-white">
            Job Post
          </button>

          {/*Theme Toggle */}
            <ThemeToggler />

          {/*Burger Menu*/}
          <HiBars3BottomRight 
            onClick={openNav}
            className="w-8 h-8 lg:hidden cursor-pointer text-black dark:text-white"/>
        </div>


      </div>
    </div>
  );
};

export default Navbar;
