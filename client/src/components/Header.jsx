import Image from 'next/image'
import Link from 'next/link'
import React from 'react'
import { Search } from './Search'
import { FaRegHeart } from 'react-icons/fa'
import { HiOutlineShoppingBag } from 'react-icons/hi'
import { Navbar } from './Navbar'
import { FaRegUser } from "react-icons/fa";

export const Header = () => {
  return (
    <>
      <div className='headerWrapper sticky top-0 z-51 bg-white'>
        <header className='py-3 px-2 border-b-[1px] border-[rgba(0,0,0,0.1)]'>
          <div className='container flex item-center justify-between'>
            <div className='logo'>
              <Link href={"/"}>
                <Image
                  src="/logo.png"
                  width={230}
                  height={61}
                  alt="logo"
                  className="w-[150px] sm:w-[180px] md:w-[200px] lg:w-[230px] h-auto object-contain"
                />
              </Link>
            </div>

            <div className='hidden lg:block'>
              <Search placeholder="Search for products..." width="500" />
            </div>


            <div className='flex items-center gap-5'>
              <div className='hidden lg:flex items-center gap-3'>
                <Link href={"/login"} className='hover:text-primary'>Login</Link>
                <span>|</span>
                <Link href={"/register"} className='hover:text-primary'>Register</Link>
              </div>

              <div className='relative group shrink-0 lg:hidden'>
                <span className='lg:text-[16px] text-[14px] text-gray-800 font-[500] hover:text-primary flex items-center gap-1 cursor-pointer'>

                  <FaRegUser size={25} />
                </span>

                <div className='absolute top-full right-0 w-[200px] bg-white shadow-md rounded-md overflow-hidden invisible opacity-0 transition group-hover:opacity-100 group-hover:visible z-50 pt-4'>

                  <Link

                    href={"/login"}
                    className='text-[14px] text-gray-800 font-[500] hover:text-primary flex py-2 px-3'
                  >
                    Login
                  </Link>

                  <Link

                    href={"/register"}
                    className='text-[14px] text-gray-800 font-[500] hover:text-primary flex py-2 px-3'
                  >
                    Register
                  </Link>
                </div>
              </div>

              <div className='flex items-center gap-8'>
                <Link href={"/wishlist"} className='relative flex group'>
                  <span className='bg-[#DC2626] w-5 h-5 text-white rounded-full flex items-center justify-center absolute -top-[10px] -right-[12px] z-50'>3</span>
                  <FaRegHeart size={25} className='text-gray-700 group-hover:text-primary' />
                </Link>

                <Link href={"/cart"} className='relative flex group'>
                  <span className='bg-[#DC2626] w-5 h-5 text-white rounded-full flex items-center justify-center absolute -top-[10px] -right-[12px] z-50'>3</span>
                  <HiOutlineShoppingBag size={25} className='text-gray-700 group-hover:text-primary' />
                </Link>
              </div>

            </div>

          </div>


          <div className='lg:hidden block'>
            <Search placeholder="Search for products..." />
          </div>

        </header>
        <Navbar />
      </div>
    </>

  )
}
