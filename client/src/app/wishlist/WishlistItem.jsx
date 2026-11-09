import { Button, Rating } from '@mui/material'
import Link from 'next/link'
import React from 'react'
import { IoMdClose } from 'react-icons/io'
import { IoCartOutline } from 'react-icons/io5'

export const WishlistItem = () => {
    return (
        <div className='productRow flex lg:flex-row flex-col items-center gap-5 p-5 border-b-[1px] border-[rgba(0,0,0,0.1)] relative'>

            <div className='flex gap-3'>
                <Link href={"product/12345"} className='img w-[25%] group'>
                    <img src={"/productImg1.jpg"} alt="image" className='w-full transition group-hover:scale-105' />
                </Link>

                <div className='info flex flex-col gap-2 w-[80%]'>
                    <span className='text-[15px] text-gray-600'>Fortune</span>
                    <Link href={"product/2343253"} className='text-[18px] text-gray-700 font-[500] '>
                        Fortune Sunlite Refined Sunflower Oil 1 L
                    </Link>

                    <Rating name="read-only" value={5} readOnly size='small' />

                    <div className='flex items-center gap-5'>
                        <div className='flex items-center justify-between gap-5'>
                            <span className='text-[#CB0000] text-[18px] font-[600] '>$25.99</span>
                            <span className='text-[#A4A4A4] text-[18px] font-[600] line-through'>$38.10</span>
                        </div>

                        <span className='text-primary  font-bold text-[15px]'>14% OFF</span>
                    </div>
                </div>
            </div>


            <div className='flex justify-center gap-4 w-[50%]'>
                <div className='lg:w-auto !w-full'>
                    <Link href={"/checkout"} ><Button className='btn-g !w-[100%]'> <IoCartOutline size={25} className='mr-2' /> Add to cart</Button></Link>
                </div>
           

            </div>
<div className='absolute top-1 right-2'>
<IoMdClose size={25} className='cursor-pointer hover:text-primary mt-2' />
</div>
            




        </div >
    )
}
