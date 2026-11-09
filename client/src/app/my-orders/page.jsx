import AccountSidebar from '@/components/AccountSidebar'
import { Button, Pagination } from '@mui/material'
import React from 'react'
import { FaAngleDown } from 'react-icons/fa'
import { MdDateRange } from 'react-icons/md'
import { OrderRow } from './OrderRow'
import { Search } from '@/components/Search'

export default function Orders() {
    return (
        <section className='bg-gray-100 py-8'>
            <div className='container'>
                <div className="flex flex-col md:flex-row gap-4 lg:gap-5 items-start">
                <div className="w-full md:w-[30%] lg:w-[25%] shrink-0">
                    <AccountSidebar />
                </div>


                <div className='wrapper w-full min-w-0 flex-1'>
                    <div className="bg-white shadow-md rounded-md mb-5 p-5">
                        <div className='flex items-center justify-between'>
                            <div>
                                <h1 className="text-[20px] font-[600] text-gray-600">
                                    Orders
                                </h1>

                                <p className="text-gray-500">
                                    There is <span className="text-primary font-bold">5</span> orders
                                </p>
                            </div>

                            <Search placeholder="Search Orders..." width="300"/>
                        </div>

                        <div className="overflow-x-auto w-full mt-5 scroll">
                            <table className="w-full">
                                <thead className='bg-gray-300'>
                                    <tr>
                                        <th></th>
                                        <th className="text-[14px] text-gray-700 font-[600] px-4 py-2 whitespace-nowrap">
                                            Order Id
                                        </th>
                                        <th className="text-[14px] text-gray-700 font-[600] px-4 py-2 whitespace-nowrap">
                                            Customer
                                        </th>
                                        <th className="text-[14px] text-gray-700 font-[600] px-4 py-2 whitespace-nowrap">
                                            Payment Id
                                        </th>

                                        <th className="text-[14px] text-gray-700 font-[600] px-4 py-2 whitespace-nowrap">
                                            Phone Number
                                        </th>
                                        <th className="text-[14px] text-gray-700 font-[600] px-4 py-2 whitespace-nowrap">
                                            Address
                                        </th>
                                        <th className="text-[14px] text-gray-700 font-[600] px-4 py-2 whitespace-nowrap">
                                            Pincode
                                        </th>
                                        <th className="text-[14px] text-gray-700 font-[600] px-4 py-2 whitespace-nowrap">
                                            Total Amount
                                        </th>

                                        <th className="text-[14px] text-gray-700 font-[600] px-4 py-2 whitespace-nowrap">
                                            User ID
                                        </th>

                                        <th className="text-[14px] text-gray-700 font-[600] px-4 py-2 whitespace-nowrap">
                                            Order Status
                                        </th>

                                        <th className="text-[14px] text-gray-700 font-[600] px-4 py-2 whitespace-nowrap">
                                            Date
                                        </th>
                                    </tr>
                                </thead>

                                <tbody>
                                    <OrderRow />
                                    <OrderRow />
                                    <OrderRow />
                                    <OrderRow />
                                    <OrderRow />
                                </tbody>
                            </table>
                        </div>

                        <div className='flex items-center justify-center py-10'>
                            <Pagination count={10} showFirstButton showLastButton />
                        </div>

                    </div>
                </div>
                </div>
            </div>
        </section>
    )
}
