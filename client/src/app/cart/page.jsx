import React from 'react'
import { CartItem } from './CartItem'
import { Button } from '@mui/material'
import Link from 'next/link'

export default function Cart() {
    return (
        <section className='bg-gray-100 py-8'>
            <div className='container'>
                <div className='flex lg:flex-row flex-col m-auto gap-10'>
                    <div className='col1 bg-white rounded-md shadow-md lg:w-[70%] w-full'>
                        <div className='p-5 border-b-[1px] border-[rgba(0,0,0,0.1)]'>
                            <h2 className='text-[20px] text-gray-700 font-[500] '>
                                Your Cart
                            </h2>
                            <p className='text-[15px] text-gray-700 font-[400] '>There are <span className='text-primary font-bold'>7</span> products in your cart</p>
                        </div>

                        <CartItem />
                        <CartItem />
                        <CartItem />
                        <CartItem />
                        <CartItem />

                    </div>

                    <div className='col1 lg:w-[30%] w-full'>
                        <div className='bg-white rounded-md shadow-md w-full'>
                            <div className='p-5 border-b-[1px] border-[rgba(0,0,0,0.1)]'>
                                <h2 className='text-[20px] text-gray-700 font-[500] '>
                                    Cart Totals
                                </h2>
                            </div>

                            <div className='info p-5'>
                                <div className='flex items-center justify-between text-[17px] text-gray-700 font-[500] py-2'>
                                    <span>Subtotal</span>
                                    <span className='text-[#CB0000] font-[600] '>$2,133</span>
                                </div>

                                <div className='flex items-center justify-between text-[17px] text-gray-700 font-[500] py-2'>
                                    <span>Shipping</span>
                                    <span className='font-[600]'>Free</span>
                                </div>

                                <div className='flex items-center justify-between text-[17px] text-gray-700 font-[500] py-2'>
                                    <span>Estimate for</span>
                                    <span className='font-[600] '>India</span>
                                </div>

                                <div className='flex items-center justify-between text-[17px] text-gray-700 font-[500] py-2'>
                                    <span>Subtotal</span>
                                    <span className='text-[#CB0000] font-[600]'>$2,133</span>
                                </div>
                            </div>

                            <div className='px-5 flex w-full pb-5'>
                               <Link href={"/checkout"} className='w-full'><Button className='btn-g w-full'>Next</Button></Link> 
                            </div>
                        </div>

                    </div>

                </div>



            </div>

        </section>
    )
}
