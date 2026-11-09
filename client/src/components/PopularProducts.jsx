"use client"
import React from 'react'
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import { ProductSlider } from './ProductSlider';

export const PopularProducts = () => {

    const [value, setValue] = React.useState(0);

    const handleChange = (event, newValue) => {
        setValue(newValue);
    };


    return (
        <section className='bg-white py-8'>
            <div className='container'>
                <div className='flex items-center justify-between mb-5 gap-2'>
                    <div className='col1 w-[30%]'>
                        <h2 className='lg:text-[20px] text-[15px] text-gray-800 font-[600]'>Popular Products</h2>
                        <p className='lg:text-[16px] text-[12px] text-gray-400'>Do not miss the current offer</p>
                    </div>

                    <div className='col2 w-[70%]  flex items-center justify-end'>
                        <Tabs
                            value={value}
                            onChange={handleChange}
                            variant="scrollable"
                            scrollButtons="auto"
                            aria-label="scrollable auto tabs example"
                        >
                            <Tab label="Fruits & Vegetables" />
                            <Tab label="Meats & Seafood" />
                            <Tab label="Breaksfast & Dairy" />
                            <Tab label="Breads & Bakery" />
                            <Tab label="Beverages" />
                            <Tab label="Frozen Foods" />
                            <Tab label="Biscuits & Snacks" />
                            <Tab label="Grocery & Staples" />
                            <Tab label="Fruits & Vegetables" />
                            <Tab label="Meats & Seafood" />
                            <Tab label="Breaksfast & Dairy" />
                            <Tab label="Breads & Bakery" />
                            <Tab label="Beverages" />
                            <Tab label="Frozen Foods" />
                            <Tab label="Biscuits & Snacks" />
                            <Tab label="Grocery & Staples" />
                        </Tabs>
                    </div>
                </div>
                <ProductSlider/>
            </div>
        </section>
    )
}

