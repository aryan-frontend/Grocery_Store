"use client"
import AccountSidebar from '@/components/AccountSidebar'
import { MyContext } from '@/context/ThemeProvider'
import { Button } from '@mui/material'
import React, { useContext } from 'react'
import { FiPlus } from 'react-icons/fi'
import { AddressBox } from './AddressBox'

export default function Address() {
    const context = useContext(MyContext);
    return (
        <section className='bg-gray-100 py-8'>
            <div className='container'>
                <div className="flex flex-col md:flex-row gap-4 lg:gap-5 items-start">
                    <div className="w-full md:w-[30%] lg:w-[25%] shrink-0">
                        <AccountSidebar />
                    </div>


                    <div className='wrapper w-full min-w-0 flex-1'>
                        <div className='bg-white shadow-md rounded-md mb-5'>
                            <div className='p-4 flex items-center justify-between gap-4 border-b-[1px] border-[rgba(0,0,0,0.1)]'>
                                <div className='info'>
                                    <h4 className='text-[20px] font-[500] text-gray-700'>
                                        Address
                                    </h4>
                                    <p className='text-[16px] text-gray-500'>
                                        Manage Your Addresses
                                    </p>
                                </div>

                                <Button className="!text-primary !border !border-primary !capitalize !font-[600] !px-5" onClick={() => context.setIsopenAddressBox(true)}>
                                    <FiPlus size={20} /> Add Address
                                </Button>
                            </div>

                            <div className='flex flex-col gap-3 p-5'>
                                <AddressBox />
                                <AddressBox />
                                <AddressBox />
                                <AddressBox />
                                <AddressBox />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
