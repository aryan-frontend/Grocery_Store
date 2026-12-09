"use client"
import { MyContext } from '@/context/ThemeProvider';
import { Button } from '@mui/material'
import { useRouter } from 'next/navigation';
import React, { useContext } from 'react'

export const Header = () => {
  const context = useContext(MyContext);
  const router = useRouter();

  

  return (
    <header className="w-full h-[60px] bg-white shadow-md flex items-center justify-end px-5 sticky top-0 z-51">

      <div className='flex items-center gap-2 relative bg-gray-200 text-[13px] px-2 py-1 rounded-md m-2' >
        <Button className="w-[50px]! h-[50px]! min-w-[50px]! rounded-full! p-0!">
          <img src={"/profileImg.jpg"} alt="profile image" className='rounded-full' />
        </Button>


        <div className='info flex flex-col leading-5' >
          <span>{context?.user?.email}</span>

          <span className='text-gray-600'>
            {context?.user?.name?.toLowerCase()}
          </span>
        </div>
      </div>
    </header>
  )
}