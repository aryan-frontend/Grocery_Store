"use client"
import Image from 'next/image'
import Link from 'next/link'
import React, { useContext, useState } from 'react'
import { Search } from './Search'
import { FaRegHeart } from 'react-icons/fa'
import { HiOutlineShoppingBag } from 'react-icons/hi'
import { Navbar } from './Navbar'
import { FaRegUser } from "react-icons/fa";
import { FaCircleUser } from 'react-icons/fa6'
import { MyContext } from '@/context/ThemeProvider'
import { Button } from '@mui/material'
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import { IoMdLogOut } from 'react-icons/io'
import { MdOutlineLocationOn } from 'react-icons/md'
import Cookies from 'js-cookie';
import { fetchDataFromApi } from '@/utils/api'
import { useRouter } from 'next/navigation'

export const Header = () => {

  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);
  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    
  };
  const context = useContext(MyContext);
  const router = useRouter();

  const logout = () => {

    fetchDataFromApi(
      `/api/user/logout?token=${Cookies.get('accessToken')}`,
      { withCredentials: true }
    ).then((res) => {
      if (res?.error === false) {
        context.setIsLogin(false);
        Cookies.remove('accessToken');
        Cookies.remove('refreshToken');
        context.setUser(null);
        setAnchorEl(null);
        router.push("/");
      }
    })

  }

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
              <div className='flex items-center gap-5'>
                {
                  context?.isLogin === false ?
                    <div className='flex items-center gap-3'>
                      <Link href={"/login"} className='hover:text-primary'>
                        Login
                      </Link>

                      <span>|</span>

                      <Link href={"/register"} className='hover:text-primary'>
                        Register
                      </Link>
                    </div>
                    :
                    <div className='flex items-center gap-1 relative' >
                      <Button
                        className='capitalize! text-gray-800! text-left! justify-start! gap-3! bg-gray-100! px-3!' onClick={handleClick}
                      >
                        <FaCircleUser
                          size={30}
                          className='text-gray-500'
                        />

                        <div className='info flex flex-col leading-5' >
                          <span>{context?.user?.email}</span>

                          <span className='text-gray-600'>
                            {context?.user?.name?.toLowerCase()}
                          </span>
                        </div>
                      </Button>

                      <Menu
                        anchorEl={anchorEl}
                        id="account-menu"
                        open={open}
                        onClose={handleClose}
                        onClick={handleClose}
                        slotProps={{
                          paper: {
                            elevation: 0,
                            sx: {
                              overflow: 'visible',
                              filter: 'drop-shadow(0px 2px 8px rgba(0,0,0,0.32))',
                              mt: 1.5,
                              '& .MuiAvatar-root': {
                                width: 32,
                                height: 32,
                                ml: -0.5,
                                mr: 1,
                              },
                              '&::before': {
                                content: '""',
                                display: 'block',
                                position: 'absolute',
                                top: 0,
                                right: 14,
                                width: 10,
                                height: 10,
                                bgcolor: 'background.paper',
                                transform: 'translateY(-50%) rotate(45deg)',
                                zIndex: 0,
                              },
                            },
                          },
                        }}
                        transformOrigin={{ horizontal: 'right', vertical: 'top' }}
                        anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
                      >
                        <MenuItem onClick={handleClose}>
                          <div className='flex items-center gap-1 w-full'>
                            <span className='w-5 flex'>
                              <FaRegUser size={20} />
                            </span>
                            My Profile
                          </div>
                        </MenuItem>

                        <MenuItem onClick={handleClose}>
                          <div className='flex items-center gap-1 w-full'>
                            <span className='w-5 flex'>
                              <FaRegHeart size={20} />
                            </span>
                            My List
                          </div>
                        </MenuItem>

                        <MenuItem onClick={handleClose}>
                          <div className='flex items-center gap-1 w-full'>
                            <span className='w-5 flex'>
                              <MdOutlineLocationOn size={20} />
                            </span>
                            Address
                          </div>
                        </MenuItem>

                        <MenuItem onClick={logout}>
                          <div className='flex items-center gap-1 w-full'>
                            <span className='w-5 flex'>
                              <IoMdLogOut size={20} />
                            </span>
                            Logout
                          </div>
                        </MenuItem>

                      </Menu>
                    </div>
                }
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
