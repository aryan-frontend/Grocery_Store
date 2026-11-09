import React from 'react'
import { Button } from '@mui/material'
import Link from 'next/link'
import { IoCartOutline } from 'react-icons/io5'
import { WishlistItem } from './WishlistItem'
import { FaRegHeart } from 'react-icons/fa'

export default function Wishlist() {
    return (
        <section className='bg-gray-100 py-8'>
            <div className='container'>
                <div className='flex lg:flex-row flex-col  m-auto gap-10'>
                    <div className='col1 bg-white rounded-md shadow-md lg:w-[70%] w-full'>
                        <div className='p-5 border-b-[1px] border-[rgba(0,0,0,0.1)]'>
                            <h2 className='text-[20px] text-gray-700 font-[500] '>
                                My Wishlist
                            </h2>
                            <p className='text-[15px] text-gray-700 font-[400] '>There are <span className='text-primary font-bold'>4</span> products in your wishlist</p>
                        </div>

                        <WishlistItem />
                        <WishlistItem />
                        <WishlistItem />
                        <WishlistItem />
                        <WishlistItem />
                        <WishlistItem />
                        <WishlistItem />

                    </div>

                    <div className='col1 lg:w-[30%] w-full'>
                        <div className='bg-white rounded-md shadow-md w-full'>
                            <div className='p-5 border-b-[1px] border-[rgba(0,0,0,0.1)]'>
                                <h2 className='text-[20px] text-gray-700 font-[500] '>
                                    Wishlist Summary
                                </h2>
                            </div>

                            <div className='info p-5'>
                                <div className='flex items-center justify-between text-[17px] text-gray-700 font-[500] py-2'>
                                    <span>Total Products</span>
                                    <span className='text-[#CB0000] font-[600] '>4</span>
                                </div>

                                <div className='flex items-center justify-between text-[17px] text-gray-700 font-[500] py-2'>
                                    <span>Estimate Values</span>
                                    <span className='text-[#CB0000] font-[600] '>$34.12</span>
                                </div>

                                <div className='flex items-center justify-between text-[17px] text-gray-700 font-[500] py-2'>
                                    <span>you Save</span>
                                    <span className='text-primary  font-[600]'>14% OFF</span>
                                </div>
                            </div>

                            <div className='px-5 flex w-full pb-5'>
                                <Link href={"/checkout"} className='w-full'><Button className='btn-g w-full flex gap-2'> <IoCartOutline size={25} />  add all to cart</Button></Link>
                            </div>

                            <div className='flex items-center justify-center gap-2 pb-5'>
                                <FaRegHeart size={13} className='text-primary' />
                                <span className='text-gray-500 text-[12px]'>Your favouite grocery, in one place</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
