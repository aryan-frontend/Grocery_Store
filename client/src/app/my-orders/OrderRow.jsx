"use client"
import { Button } from '@mui/material'
import React, { useState } from 'react'
import { FaAngleDown } from 'react-icons/fa'
import { MdDateRange } from 'react-icons/md'

export const OrderRow = () => {

    const [expendIndex, setExpendIndex] = useState(false);

    return (
        <>
            <tr className='border-b-[1px] border-[rgba(0,0,0,0.1)] hover:bg-[#f1f1f1]'>
                <td className="text-[14px] text-gray-600 px-4 py-2 font-bold">
                    <Button
                        className="!min-w-[40px] !h-[40px] !w-[40px] !rounded-full !text-gray-500 !bg-gray-100 hover:!bg-gray-200"
                        onClick={() => setExpendIndex(!expendIndex)}
                    >
                        <FaAngleDown
                            size={20}
                            className={`transition-all ${expendIndex === true && "rotate-180"
                                }`}
                        />
                    </Button>
                </td>
                <td className="text-[14px] text-gray-700 font-[500] px-4 py-2">
                    #3413
                </td>

                <td className="text-[14px] text-gray-700 font-[500] px-4 py-2">
                    <div className="flex items-center gap-3 w-[300px]">
                        <div className="rounded-full w-[40px] h-[40px] overflow-hidden">
                            <img
                                src="/profileImg.jpg"
                                alt="Customer profile"
                                className="w-full h-full object-cover rounded-full"
                            />
                        </div>

                        <div className="info flex flex-col gap-1">
                            <span className="text-gray-600 text-[14px]">
                                Aryan Pounikar
                            </span>
                            <span className="text-gray-500 text-[14px]">
                                aryan.pounikar13@gmail.com
                            </span>
                        </div>
                    </div>
                </td>



                <td className="text-[14px] text-gray-700 font-[500] px-4 py-2 whitespace-nowrap">
                    pay_RLSUjirsStvN9Zu
                </td>

                <td className="text-[14px] text-gray-700 font-[500] px-4 py-2 whitespace-nowrap">
                    +91 9876543212
                </td>

                <td className="text-[14px] text-gray-700 font-[500] px-4 py-2">
                    <div className="w-[300px] py-3">
                        <span className="bg-gray-100 rounded-md px-2 py-1 border border-[rgba(0,0,0,0.1)]">
                            Home
                        </span>
                        <p className="pt-2">
                            H No 222 Street No 6 Adarsh Mohalla Delhi near govt school Delhi India
                        </p>
                    </div>
                </td>

                <td className="text-[14px] text-gray-700 font-[500] px-4 py-2">
                    110053
                </td>

                <td className="text-[14px] text-gray-700 font-[500] px-4 py-2">
                    $540
                </td>

                <td className="text-[14px] px-4 py-2 whitespace-nowrap text-primary font-bold">
                    67ced8a3d9ec6f3a176344cf
                </td>

                <td className="text-[14px] text-gray-600 font-[500] px-4 py-2">
                    <span className="px-4 py-1 bg-primary/80 text-white rounded-full">
                        Confirm
                    </span>
                </td>

                <td className="text-[14px] text-gray-700 font-[500] px-4 py-2 whitespace-nowrap">
                    <div className="flex items-center gap-1">
                        <MdDateRange size={20} />
                        2025-10-14
                    </div>
                </td>
            </tr>

            {
                expendIndex === true &&
                <tr className='bg-gray-100'>
                    <td colSpan={3} className="p-5">
                        <div className="flex items-center gap-3">
                            <div className="img rounded-md overflow-hidden w-[80px] h-[80px]">
                                <img
                                    src="https://isomorphic-furyroad.vercel.app/_next/image?url=https%3A%2F%2Fisomorphic-furyroad.s3.amazonaws.com%2Fpublic%2Fproducts%2Fmodern%2F7.webp&w=1920&q=75"
                                    className="w-full h-full object-cover"
                                    alt="Tasty Metal Shirt"
                                />
                            </div>

                            <div className="info flex flex-col">
                                <h2 className="text-gray-900 text-[15px] font-[500]">
                                    Tasty Metal Shirt
                                </h2>

                                <span className="text-gray-600 text-[13px] font-[500]">
                                    Shoes
                                </span>

                                <span className="text-gray-600 text-[13px] font-[500]">
                                    Unit Price: $410.00
                                </span>
                            </div>
                        </div>
                    </td>

                    <td colSpan={1} className="p-5">
                        X2
                    </td>

                    <td colSpan={1} className="p-5">
                        <span className='text-gray-950 font-[500]'>$820</span>
                    </td>
                    <td></td>
                    <td></td>
                    <td></td>
                    <td></td>
                    <td></td>
                    <td></td>
                </tr>
            }



        </>
    )
}
