import { Button } from '@mui/material'
import React from 'react'

export const Header = () => {
  return (
    <header className="w-full h-[60px] bg-white shadow-md flex items-center justify-end px-5 sticky top-0 z-51">
      <Button className="w-[50px]! h-[50px]! min-w-[50px]! rounded-full! p-0!">
        <img src={"/profileImg.jpg"} alt="profile image" className='rounded-full' />
      </Button>
    </header>
  )
}