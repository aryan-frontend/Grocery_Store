"use client"
import React, { useState } from 'react'
import MenuItem from '@mui/material/MenuItem';
import Select from '@mui/material/Select';
import { Button, Rating } from '@mui/material';
import { UploadBox } from '@/components/UploadBox';
import { IoMdClose } from 'react-icons/io';

export default function AddProduct() {
    const [categoryVal, setCategoryVal] = useState('');
    const [value, setValue] = useState(1);

    const handleChangeCategory = (event) => {
        setCategoryVal(event.target.value);
    };

    const [isFeaturedVal, setisFeaturedVal] = useState('');

    const handleChangeisFeaturedVal = (event) => {
        setisFeaturedVal(event.target.value);
    };
    return (
        <div className='px-5 py-3'>
            <div className='bg-white shadow-md rounded-md p-5'>
                <h2 className='text-[18px] text-gray-700 font-[600]'>
                    Add Product
                </h2>

                <form className='mt-5'>
                    <div className='form-group mb-4 flex flex-col gap-1'>
                        <span className='text-[15px] text-gray-800'>
                            Product Name
                        </span>
                        <input
                            type='text'
                            className='w-full h-[40px] border border-[rgba(0,0,0,0.2)] outline-none rounded-sm focus:border-[rgba(0,0,0,0.4)] px-3'
                        />
                    </div>

                    <div className='form-group mb-4 flex flex-col gap-1'>
                        <span className='text-[15px] text-gray-800'>
                            Product Description
                        </span>
                        <textarea
                            type='text'
                            className='w-full h-[120px] border border-[rgba(0,0,0,0.2)] outline-none rounded-sm focus:border-[rgba(0,0,0,0.4)] px-3 py-3'
                        />
                    </div>

                    <div className='grid grid-cols-4 gap-5'>
                        <div className='col flex flex-col gap-1'>
                            <span className='text-[15px] text-gray-800'>
                                Product Category
                            </span>

                            <Select
                                size='small'
                                value={categoryVal}
                                onChange={handleChangeCategory}
                                displayEmpty
                                inputProps={{ 'aria-label': 'Without label' }}
                            >
                                <MenuItem value="">
                                    <em>None</em>
                                </MenuItem>
                                <MenuItem value={10}>Ten</MenuItem>
                                <MenuItem value={20}>Twenty</MenuItem>
                                <MenuItem value={30}>Thirty</MenuItem>
                            </Select>
                        </div>

                        <div className='col flex flex-col gap-1'>
                            <span className='text-[15px] text-gray-800'>
                                Product Price
                            </span>
                            <input
                                type='number'
                                className='w-full h-[40px] border border-[rgba(0,0,0,0.2)] outline-none rounded-sm focus:border-[rgba(0,0,0,0.4)] px-3'
                            />
                        </div>

                        <div className='col flex flex-col gap-1'>
                            <span className='text-[15px] text-gray-800'>
                                Product Old Price
                            </span>
                            <input
                                type='number'
                                className='w-full h-[40px] border border-[rgba(0,0,0,0.2)] outline-none rounded-sm focus:border-[rgba(0,0,0,0.4)] px-3 text-[14px]'
                            />
                        </div>

                        <div className='col flex flex-col gap-1'>
                            <span className='text-[15px] text-gray-800'>
                                Is Featured?
                            </span>

                            <Select
                                value={isFeaturedVal}
                                onChange={handleChangeisFeaturedVal}
                                displayEmpty
                                inputProps={{ 'aria-label': 'Without label' }}
                                size='small'
                            >
                                <MenuItem value={10}>True</MenuItem>
                                <MenuItem value={20}>False</MenuItem>
                            </Select>
                        </div>

                        <div className='col flex flex-col gap-1'>
                            <span className='text-[15px] text-gray-800'>
                                Product Stock
                            </span>
                            <input
                                type='number'
                                className='w-full h-[40px] border border-[rgba(0,0,0,0.2)] outline-none rounded-sm focus:border-[rgba(0,0,0,0.4)] px-3 text-[14px]'
                            />
                        </div>

                        {/* Product Brand */}
                        <div className='col flex flex-col gap-1'>
                            <span className='text-[15px] text-gray-800'>
                                Product Brand
                            </span>
                            <input
                                type='text'
                                className='w-full h-[40px] border border-[rgba(0,0,0,0.2)] outline-none rounded-sm focus:border-[rgba(0,0,0,0.4)] px-3 text-[14px]'
                            />
                        </div>

                        {/* Product Discount */}
                        <div className='col flex flex-col gap-1'>
                            <span className='text-[15px] text-gray-800'>
                                Product Discount
                            </span>
                            <input
                                type='number'
                                className='w-full h-[40px] border border-[rgba(0,0,0,0.2)] outline-none rounded-sm focus:border-[rgba(0,0,0,0.4)] px-3 text-[14px]'
                            />
                        </div>

                        <div className='col flex flex-col gap-1'>
                            <span className='text-[15px] text-gray-800'>
                                Product Rating
                            </span>

                            <Rating
                                name="simple-controlled"
                                value={2}
                                onChange={(event, newValue) => {
                                    setValue(newValue);
                                }}
                            />
                        </div>

                    </div>

                    <div className='mt-5'>
                        <h2 className='text-[16px] text-gray-700 font-[600]'>
                            Media & Images
                        </h2>

                        <div className='flex items-center gap-4 mt-2'>

                            <div className='w-[150px] h-[120px] rounded-md bg-gray-100 border border-[rgba(0,0,0,0.3)] flex items-center justify-center flex-col gap-2 relative'>

                                <img
                                    src="/productImg1.jpg"
                                    className='w-full h-full object-cover'
                                />

                                <span className='flex items-center justify-center bg-red-700 rounded-full w-6 h-6 absolute -top-[8px] -right-[8px] cursor-pointer'>
                                    <IoMdClose size={20} className='text-white' />
                                </span>

                            </div>

                            <UploadBox />

                        </div>

                        <br />

                        <Button className='btn-g !px-7'>
                            Publish & View
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    )
}
