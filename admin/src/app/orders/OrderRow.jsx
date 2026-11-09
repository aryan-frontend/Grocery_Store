
"use client"

import { Button } from '@mui/material'
import React, { useState } from 'react'
import { FaAngleDown } from 'react-icons/fa'
import { MdDateRange } from 'react-icons/md'

export const OrderRow = () => {

    const [expandIndex, setExpandIndex] = useState(false)

    return (
        <>
            <tr className="border-b border-gray-200 hover:bg-gray-50">

                {/* EXPAND */}
                <td className="px-1 py-3 text-center">
                    <Button
                        className="!min-w-[28px] !w-[28px] !h-[28px] !p-0 !rounded-full !text-gray-600 !bg-gray-100"
                        onClick={() => setExpandIndex(!expandIndex)}
                    >
                        <FaAngleDown
                            size={14}
                            className={`transition-transform ${
                                expandIndex ? 'rotate-180' : ''
                            }`}
                        />
                    </Button>
                </td>

                {/* ORDER ID */}
                <td className="px-1 sm:px-2 py-3 text-xs text-gray-700 font-medium truncate">
                    #3413
                </td>

                {/* CUSTOMER */}
                <td className="px-1 sm:px-2 py-3">
                    <div className="flex items-center gap-2 min-w-0">

                        <img
                            src="/profileImg.jpg"
                            alt="Customer"
                            className="w-8 h-8 rounded-full object-cover shrink-0"
                        />

                        <div className="min-w-0 flex flex-col">
                            <span className="text-xs text-gray-700 font-semibold truncate">
                                Aryan Pounikar
                            </span>

                            <span className="text-[10px] text-gray-500 truncate">
                                aryan.pounikar13@gmail.com
                            </span>
                        </div>

                    </div>
                </td>

                {/* PAYMENT ID */}
                <td className="px-1 sm:px-2 py-3">
                    <span
                        className="block text-[10px] text-gray-600 truncate"
                        title="pay_RLSUjirsStvN9Zu"
                    >
                        pay_RLSUjirsStvN9Zu
                    </span>
                </td>

                {/* PHONE */}
                <td className="px-1 sm:px-2 py-3">
                    <span className="block text-[11px] text-gray-700 truncate">
                        +91 9876543212
                    </span>
                </td>

                {/* ADDRESS */}
                <td className="px-1 sm:px-2 py-3">
                    <span
                        className="block text-[11px] text-gray-600 line-clamp-2 break-words"
                        title="H No 222 Street No 6 Adarsh Mohalla Delhi near govt school Delhi India"
                    >
                        H No 222 Street No 6 Adarsh Mohalla Delhi near govt school Delhi India
                    </span>
                </td>

                {/* PINCODE */}
                <td className="px-1 sm:px-2 py-3 text-[11px] text-gray-700 truncate">
                    110053
                </td>

                {/* AMOUNT */}
                <td className="px-1 sm:px-2 py-3 text-xs text-gray-700 font-semibold truncate">
                    $540
                </td>

                {/* USER ID */}
                <td className="px-1 sm:px-2 py-3">
                    <span
                        className="block text-[10px] text-primary font-semibold truncate"
                        title="67ced8a3d9ec6f3a176344cf"
                    >
                        67ced8a3d9ec6f3a176344cf
                    </span>
                </td>

                {/* STATUS */}
                <td className="px-1 sm:px-2 py-3">
                    <span className="inline-block text-[10px] bg-primary/80 text-white px-2 py-1 rounded-full">
                        Confirm
                    </span>
                </td>

                {/* DATE */}
                <td className="px-1 sm:px-2 py-3">
                    <div className="flex items-center gap-1 text-[10px] text-gray-700">
                        <MdDateRange size={14} className="shrink-0" />
                        <span>14-10-25</span>
                    </div>
                </td>

            </tr>

            {/* EXPANDED ORDER DETAILS */}
            {expandIndex && (
                <tr className="bg-gray-50">
                    <td colSpan={11} className="p-4">

                        <div className="flex items-center gap-4 flex-wrap">

                            <img
                                src="https://isomorphic-furyroad.vercel.app/_next/image?url=https%3A%2F%2Fisomorphic-furyroad.s3.amazonaws.com%2Fpublic%2Fproducts%2Fmodern%2F7.webp&w=1920&q=75"
                                alt="Product"
                                className="w-[65px] h-[65px] rounded-md object-cover shrink-0"
                            />

                            <div className="flex flex-col gap-1">
                                <h2 className="text-sm font-semibold text-gray-800">
                                    Tasty Metal Shirt
                                </h2>

                                <span className="text-xs text-gray-500">
                                    Category: Shoes
                                </span>

                                <span className="text-xs text-gray-500">
                                    Unit Price: $410.00
                                </span>
                            </div>

                            <div className="ml-auto flex items-center gap-8">
                                <div>
                                    <p className="text-xs text-gray-500">
                                        Quantity
                                    </p>
                                    <p className="font-semibold text-sm">
                                        X2
                                    </p>
                                </div>

                                <div>
                                    <p className="text-xs text-gray-500">
                                        Total
                                    </p>
                                    <p className="font-semibold text-sm">
                                        $820
                                    </p>
                                </div>
                            </div>

                        </div>

                    </td>
                </tr>
            )}

        </>
    )
}
