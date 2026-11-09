"use client"
import { Sidebar } from '@/components/Sidebar';
import { Button } from '@mui/material';
import React, { useState } from 'react'
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import { ProductItem } from '@/components/ProductItem';
import Pagination from '@mui/material/Pagination';

export default function ProductPage() {
  const [sortBy, setSortBy] = useState("Name, A to Z");

  const [anchorEl, setAnchorEl] = React.useState(null);
  const open = Boolean(anchorEl);
  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };
  return (
    <section className='py-5 bg-white'>
      <div className='container flex lg:flex-row flex-col gap-4'>
        <div className='sidebarWrapper lg:w-[15%] md:w-[30%] w-full'>
          <Sidebar />
        </div>

        <div className='rightContent lg:w-[85%] w-full lg:pl-5'>
          <div className='top-strip w-full bg-[#f1f1f1] p-2 rounded-md h-12 flex items-center justify-between px-4 sticky top-[148px] z-[49]'>
            <span className='text-[15px] text-gray-700 font-[600]'>There are 25 products</span>
            <div className='flex items-center gap-3'>
              <span className='text-[15px] text-gray-700 font-[600]'>Sory By</span>

              <div className='relative'>
                <Button className='!bg-white !capitalize !text-gray-900 !py-[4px] !px-3' onClick={handleClick}>{sortBy}</Button>

                <Menu
                  id="basic-menu"
                  anchorEl={anchorEl}
                  open={open}
                  onClose={handleClose}
                  slotProps={{
                    list: {
                      'aria-labelledby': "basic-button",
                    },
                  }}
                >
                  <MenuItem onClick={handleClose}>Name, A to Z</MenuItem>
                  <MenuItem onClick={handleClose}>Name, Z to A</MenuItem>
                  <MenuItem onClick={handleClose}>Price Low to High</MenuItem>
                  <MenuItem onClick={handleClose}>Price High to Low</MenuItem>
                </Menu>


              </div>
            </div>
          </div>

          <div className='grid lg:grid-cols-5 md:grid-cols-3 grid-cols-2 gap-5 py-5'>
            <ProductItem />
            <ProductItem />
            <ProductItem />
            <ProductItem />
            <ProductItem />
            <ProductItem />
            <ProductItem />
            <ProductItem />
            <ProductItem />
            <ProductItem />
            <ProductItem />
            <ProductItem />
            <ProductItem />
            <ProductItem />
            <ProductItem />
            <ProductItem />
            <ProductItem />
            <ProductItem />
            <ProductItem />
            <ProductItem />
            <ProductItem />
            <ProductItem />
            <ProductItem />
            <ProductItem />
            <ProductItem />

          </div>

          <div className='flex items-center justify-center mt-5'>
            <Pagination count={10} showFirstButton showLastButton />
          </div>
        </div>

      </div>
    </section>
  );
}
