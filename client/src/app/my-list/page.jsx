import AccountSidebar from '@/components/AccountSidebar'
import { Button, Rating } from '@mui/material'
import React from 'react'
import { IoMdClose } from 'react-icons/io'

export default function MyList() {
    return (
        <section className='bg-gray-100 py-8'>
            <div className='container'>
                <div className="flex flex-col md:flex-row gap-4 lg:gap-5 items-start">
                    <div className="w-full md:w-[30%] lg:w-[25%] shrink-0">
                        <AccountSidebar />
                    </div>

                    <div className='wrapper w-full min-w-0 flex-1'>
                        <div className='bg-white shadow-md rounded-md mb-5'>
                            <div className='p-4 flex items-center justify-between border-b-[1px] border-[rgba(0,0,0,0.1)]'>
                                <div className='info'>
                                    <h4 className='text-[20px] font-[500] text-gray-700'>
                                        My List
                                    </h4>

                                    <p className='text-[15px] text-gray-500'>
                                        There are <span className='text-primary font-bold'>4</span> products in your My List
                                    </p>
                                </div>
                            </div>

                            <div className='flex flex-col gap-2 p-3'>
                                <div className='myListBox flex items-center gap-3 border-b-[1px] border-[rgba(0,0,0,0.1)] py-3'>
                                    <div className='img w-[80px] h-[100px] group'>
                                        <img
                                            src={"/productImg1.jpg"}
                                            className='w-full h-full object-cover transition-all group-hover:scale-105 cursor-pointer'
                                        />
                                    </div>

                                    <div className='info flex flex-col gap-[5px]'>
                                        <span className='text-[13px] text-gray-600'>
                                            Fortune
                                        </span>

                                        <h3 className='text-[16px] text-gray-800 font-[500]'>
                                            Fortune Sunlite Refined Sunflower Oil 1 L
                                        </h3>

                                        <Rating
                                            name="read-only"
                                            value={5}
                                            readOnly
                                            size='small'
                                        />

                                        <div className='flex items-center gap-5'>
                                            <span className='text-[#CB0000] text-[16px] font-[600]'>
                                                $25.99
                                            </span>

                                            <span className='text-[#A4A4A4] text-[16px] font-[600] line-through'>
                                                $38.10
                                            </span>

                                            <span className='text-primary font-bold text-[16px] font-[600]'>
                                                14% OFF
                                            </span>
                                        </div>
                                    </div>

                                    <Button className='!w-[50px] !h-[50px] !min-w-[50px] !rounded-full !p-0 !text-gray-700 !ml-auto'>
                                        <IoMdClose size={20} />
                                    </Button>
                                </div>
                            </div>

                            <div className='flex flex-col gap-2 p-3'>
                                <div className='myListBox flex items-center gap-3 border-b-[1px] border-[rgba(0,0,0,0.1)] py-3'>
                                    <div className='img w-[80px] h-[100px] group'>
                                        <img
                                            src={"/productImg1.jpg"}
                                            className='w-full h-full object-cover transition-all group-hover:scale-105 cursor-pointer'
                                        />
                                    </div>

                                    <div className='info flex flex-col gap-[5px]'>
                                        <span className='text-[13px] text-gray-600'>
                                            Fortune
                                        </span>

                                        <h3 className='text-[16px] text-gray-800 font-[500]'>
                                            Fortune Sunlite Refined Sunflower Oil 1 L
                                        </h3>

                                        <Rating
                                            name="read-only"
                                            value={5}
                                            readOnly
                                            size='small'
                                        />

                                        <div className='flex items-center gap-5'>
                                            <span className='text-[#CB0000] text-[16px] font-[600]'>
                                                $25.99
                                            </span>

                                            <span className='text-[#A4A4A4] text-[16px] font-[600] line-through'>
                                                $38.10
                                            </span>

                                            <span className='text-primary font-bold text-[16px] font-[600]'>
                                                14% OFF
                                            </span>
                                        </div>
                                    </div>

                                    <Button className='!w-[50px] !h-[50px] !min-w-[50px] !rounded-full !p-0 !text-gray-700 !ml-auto'>
                                        <IoMdClose size={20} />
                                    </Button>
                                </div>
                            </div>

                            <div className='flex flex-col gap-2 p-3'>
                                <div className='myListBox flex items-center gap-3 border-b-[1px] border-[rgba(0,0,0,0.1)] py-3'>
                                    <div className='img w-[80px] h-[100px] group'>
                                        <img
                                            src={"/productImg1.jpg"}
                                            className='w-full h-full object-cover transition-all group-hover:scale-105 cursor-pointer'
                                        />
                                    </div>

                                    <div className='info flex flex-col gap-[5px]'>
                                        <span className='text-[13px] text-gray-600'>
                                            Fortune
                                        </span>

                                        <h3 className='text-[16px] text-gray-800 font-[500]'>
                                            Fortune Sunlite Refined Sunflower Oil 1 L
                                        </h3>

                                        <Rating
                                            name="read-only"
                                            value={5}
                                            readOnly
                                            size='small'
                                        />

                                        <div className='flex items-center gap-5'>
                                            <span className='text-[#CB0000] text-[16px] font-[600]'>
                                                $25.99
                                            </span>

                                            <span className='text-[#A4A4A4] text-[16px] font-[600] line-through'>
                                                $38.10
                                            </span>

                                            <span className='text-primary font-bold text-[16px] font-[600]'>
                                                14% OFF
                                            </span>
                                        </div>
                                    </div>

                                    <Button className='!w-[50px] !h-[50px] !min-w-[50px] !rounded-full !p-0 !text-gray-700 !ml-auto'>
                                        <IoMdClose size={20} />
                                    </Button>
                                </div>
                            </div>

                            <div className='flex flex-col gap-2 p-3'>
                                <div className='myListBox flex items-center gap-3 border-b-[1px] border-[rgba(0,0,0,0.1)] py-3'>
                                    <div className='img w-[80px] h-[100px] group'>
                                        <img
                                            src={"/productImg1.jpg"}
                                            className='w-full h-full object-cover transition-all group-hover:scale-105 cursor-pointer'
                                        />
                                    </div>

                                    <div className='info flex flex-col gap-[5px]'>
                                        <span className='text-[13px] text-gray-600'>
                                            Fortune
                                        </span>

                                        <h3 className='text-[16px] text-gray-800 font-[500]'>
                                            Fortune Sunlite Refined Sunflower Oil 1 L
                                        </h3>

                                        <Rating
                                            name="read-only"
                                            value={5}
                                            readOnly
                                            size='small'
                                        />

                                        <div className='flex items-center gap-5'>
                                            <span className='text-[#CB0000] text-[16px] font-[600]'>
                                                $25.99
                                            </span>

                                            <span className='text-[#A4A4A4] text-[16px] font-[600] line-through'>
                                                $38.10
                                            </span>

                                            <span className='text-primary font-bold text-[16px] font-[600]'>
                                                14% OFF
                                            </span>
                                        </div>
                                    </div>

                                    <Button className='!w-[50px] !h-[50px] !min-w-[50px] !rounded-full !p-0 !text-gray-700 !ml-auto'>
                                        <IoMdClose size={20} />
                                    </Button>
                                </div>
                            </div>


                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
