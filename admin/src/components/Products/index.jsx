"use client"
import { Button, Rating } from '@mui/material'
import React, { useState } from 'react'
import MenuItem from '@mui/material/MenuItem';
import Select from '@mui/material/Select';
import { Search } from '../Search';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TablePagination from '@mui/material/TablePagination';
import TableRow from '@mui/material/TableRow';
import Checkbox from '@mui/material/Checkbox';
import Image from 'next/image';
import { RiEdit2Line } from 'react-icons/ri';
import { IoEyeOutline } from 'react-icons/io5';
import { FaRegTrashAlt } from 'react-icons/fa';
import Link from 'next/link';
const label = { slotProps: { input: { 'aria-label': 'Checkbox demo' } } };

const columns = [
  { id: 'ID', label: 'ID', minWidth: 90 },
  { id: 'PRODUCT', label: 'PRODUCT', minWidth: 300 },
  { id: 'CATEGORY', label: 'CATEGORY', minWidth: 100 },
  { id: 'PRICE', label: 'PRICE', minWidth: 100 },
  { id: 'STOCK', label: 'STOCK', minWidth: 100 },
  { id: 'RATING', label: 'RATING', minWidth: 100 },
  { id: 'ACTIONS', label: 'ACTIONS', minWidth: 200 },
];


export const ProductComponent = () => {

  const [page, setPage] = React.useState(0);
  const [rowsPerPage, setRowsPerPage] = React.useState(10);

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(+event.target.value);
    setPage(0);
  };

  const [category, setCategory] = useState('');

  const handleChangeCategory = (event) => {
    setCategory(event.target.value);
  };

  return (
    <section className='w-full py-4'>
      <div className='flex items-center justify-between'>
        <h2 className='text-[18px] text-gray-700 font-[600]'>
          Products
        </h2>
        <Link href={'/products-list/add-product'}>
          <Button className='btn-g' size='small'>
            Add Product
          </Button>
        </Link>
      </div>

      <div className='w-full p-4 rounded-md shadow-md bg-white mt-3'>
        <div className='flex items-center justify-between mb-3'>
          <div className='col w-[200px]'>
            <h6 className='mb-1 text-[14px] text-gray-700 font-[600]'>Category by</h6>
            <Select
              value={category}
              onChange={handleChangeCategory}
              displayEmpty
              inputProps={{ 'aria-label': 'Age' }}
              className='w-full'
            >
              <MenuItem value="">
                <em>None</em>
              </MenuItem>
              <MenuItem value={10}>Ten</MenuItem>
              <MenuItem value={20}>Twenty</MenuItem>
              <MenuItem value={30}>Thirty</MenuItem>
            </Select>

          </div>

          <div className='col'>
            <Search placeholder="Search products..." width="400px" />
          </div>

        </div>

        <TableContainer sx={{ maxHeight: 440 }}>
          <Table stickyHeader aria-label="sticky table">
            <TableHead>
              <TableRow>
                {columns.map((column) => (
                  <TableCell
                    key={column.id}
                    align={column.align}
                    style={{ minWidth: column.minWidth }}
                  >
                    {column.label}
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              <TableRow hover >
                <TableCell>
                  <Checkbox {...label} />
                </TableCell>

                <TableCell>
                  <div className='flex items-center gap-3'>
                    <div className='img p-1 bg-white rounded-md'>
                      <Image
                        src='/productImg1.jpg'
                        alt='product image'
                        width={50}
                        height={70}
                        className='object-cover'
                      />
                    </div>

                    <div className='info'>
                      <h3 className='text-[13px] text-gray-800 font-[600]'>
                        Fortune Sunlite Refined Sunflower Oil...
                      </h3>
                      <span className='text-gray-700 text-[13px]'>
                        Lays
                      </span>
                    </div>
                  </div>
                </TableCell>

                <TableCell>
                  Grocery
                </TableCell>

                <TableCell>
                  <div className='flex flex-col'>
                    <span className='text-[#CB0000] text-[14px] font-[600]'>
                      $25.99
                    </span>

                    <span className='text-[#A4A4A4] text-[14px] font-[600] line-through'>
                      $38.10
                    </span>
                  </div>
                </TableCell>

                <TableCell>
                  <span className='text-primary font-bold'>
                    4344
                  </span>
                </TableCell>

                <TableCell>
                  <Rating name="read-only" value={4} readOnly />
                </TableCell>

                <TableCell>
                  <div className='flex items-center gap-2'>

                    <Button className='w-[40px]! h-[40px]! min-w-[40px]! rounded-full! text-gray-900!'>
                      <RiEdit2Line size={20} className='' />
                    </Button>

                    <Button className='w-[40px]! h-[40px]! min-w-[40px]! rounded-full! text-gray-900!'>
                      <IoEyeOutline size={20} className='' />
                    </Button>

                    <Button className='w-[40px]! h-[40px]! min-w-[40px]! rounded-full! text-gray-900!'>
                      <FaRegTrashAlt size={16} className='' />
                    </Button>

                  </div>
                </TableCell>

              </TableRow>

              <TableRow hover >
                <TableCell>
                  <Checkbox {...label} />
                </TableCell>

                <TableCell>
                  <div className='flex items-center gap-3'>
                    <div className='img p-1 bg-white rounded-md'>
                      <Image
                        src='/productImg1.jpg'
                        alt='product image'
                        width={50}
                        height={70}
                        className='object-cover'
                      />
                    </div>

                    <div className='info'>
                      <h3 className='text-[13px] text-gray-800 font-[600]'>
                        Fortune Sunlite Refined Sunflower Oil...
                      </h3>
                      <span className='text-gray-700 text-[13px]'>
                        Lays
                      </span>
                    </div>
                  </div>
                </TableCell>

                <TableCell>
                  Grocery
                </TableCell>

                <TableCell>
                  <div className='flex flex-col'>
                    <span className='text-[#CB0000] text-[14px] font-[600]'>
                      $25.99
                    </span>

                    <span className='text-[#A4A4A4] text-[14px] font-[600] line-through'>
                      $38.10
                    </span>
                  </div>
                </TableCell>

                <TableCell>
                  <span className='text-primary font-bold'>
                    4344
                  </span>
                </TableCell>

                <TableCell>
                  <Rating name="read-only" value={4} readOnly />
                </TableCell>

                <TableCell>
                  <div className='flex items-center gap-2'>

                    <Button className='w-[40px]! h-[40px]! min-w-[40px]! rounded-full! text-gray-900!'>
                      <RiEdit2Line size={20} className='' />
                    </Button>

                    <Button className='w-[40px]! h-[40px]! min-w-[40px]! rounded-full! text-gray-900!'>
                      <IoEyeOutline size={20} className='' />
                    </Button>

                    <Button className='w-[40px]! h-[40px]! min-w-[40px]! rounded-full! text-gray-900!'>
                      <FaRegTrashAlt size={16} className='' />
                    </Button>

                  </div>
                </TableCell>

              </TableRow>

              <TableRow hover >
                <TableCell>
                  <Checkbox {...label} />
                </TableCell>

                <TableCell>
                  <div className='flex items-center gap-3'>
                    <div className='img p-1 bg-white rounded-md'>
                      <Image
                        src='/productImg1.jpg'
                        alt='product image'
                        width={50}
                        height={70}
                        className='object-cover'
                      />
                    </div>

                    <div className='info'>
                      <h3 className='text-[13px] text-gray-800 font-[600]'>
                        Fortune Sunlite Refined Sunflower Oil...
                      </h3>
                      <span className='text-gray-700 text-[13px]'>
                        Lays
                      </span>
                    </div>
                  </div>
                </TableCell>

                <TableCell>
                  Grocery
                </TableCell>

                <TableCell>
                  <div className='flex flex-col'>
                    <span className='text-[#CB0000] text-[14px] font-[600]'>
                      $25.99
                    </span>

                    <span className='text-[#A4A4A4] text-[14px] font-[600] line-through'>
                      $38.10
                    </span>
                  </div>
                </TableCell>

                <TableCell>
                  <span className='text-primary font-bold'>
                    4344
                  </span>
                </TableCell>

                <TableCell>
                  <Rating name="read-only" value={4} readOnly />
                </TableCell>

                <TableCell>
                  <div className='flex items-center gap-2'>

                    <Button className='w-[40px]! h-[40px]! min-w-[40px]! rounded-full! text-gray-900!'>
                      <RiEdit2Line size={20} className='' />
                    </Button>

                    <Button className='w-[40px]! h-[40px]! min-w-[40px]! rounded-full! text-gray-900!'>
                      <IoEyeOutline size={20} className='' />
                    </Button>

                    <Button className='w-[40px]! h-[40px]! min-w-[40px]! rounded-full! text-gray-900!'>
                      <FaRegTrashAlt size={16} className='' />
                    </Button>

                  </div>
                </TableCell>

              </TableRow>

              <TableRow hover >
                <TableCell>
                  <Checkbox {...label} />
                </TableCell>

                <TableCell>
                  <div className='flex items-center gap-3'>
                    <div className='img p-1 bg-white rounded-md'>
                      <Image
                        src='/productImg1.jpg'
                        alt='product image'
                        width={50}
                        height={70}
                        className='object-cover'
                      />
                    </div>

                    <div className='info'>
                      <h3 className='text-[13px] text-gray-800 font-[600]'>
                        Fortune Sunlite Refined Sunflower Oil...
                      </h3>
                      <span className='text-gray-700 text-[13px]'>
                        Lays
                      </span>
                    </div>
                  </div>
                </TableCell>

                <TableCell>
                  Grocery
                </TableCell>

                <TableCell>
                  <div className='flex flex-col'>
                    <span className='text-[#CB0000] text-[14px] font-[600]'>
                      $25.99
                    </span>

                    <span className='text-[#A4A4A4] text-[14px] font-[600] line-through'>
                      $38.10
                    </span>
                  </div>
                </TableCell>

                <TableCell>
                  <span className='text-primary font-bold'>
                    4344
                  </span>
                </TableCell>

                <TableCell>
                  <Rating name="read-only" value={4} readOnly />
                </TableCell>

                <TableCell>
                  <div className='flex items-center gap-2'>

                    <Button className='w-[40px]! h-[40px]! min-w-[40px]! rounded-full! text-gray-900!'>
                      <RiEdit2Line size={20} className='' />
                    </Button>

                    <Button className='w-[40px]! h-[40px]! min-w-[40px]! rounded-full! text-gray-900!'>
                      <IoEyeOutline size={20} className='' />
                    </Button>

                    <Button className='w-[40px]! h-[40px]! min-w-[40px]! rounded-full! text-gray-900!'>
                      <FaRegTrashAlt size={16} className='' />
                    </Button>

                  </div>
                </TableCell>

              </TableRow>

              <TableRow hover >
                <TableCell>
                  <Checkbox {...label} />
                </TableCell>

                <TableCell>
                  <div className='flex items-center gap-3'>
                    <div className='img p-1 bg-white rounded-md'>
                      <Image
                        src='/productImg1.jpg'
                        alt='product image'
                        width={50}
                        height={70}
                        className='object-cover'
                      />
                    </div>

                    <div className='info'>
                      <h3 className='text-[13px] text-gray-800 font-[600]'>
                        Fortune Sunlite Refined Sunflower Oil...
                      </h3>
                      <span className='text-gray-700 text-[13px]'>
                        Lays
                      </span>
                    </div>
                  </div>
                </TableCell>

                <TableCell>
                  Grocery
                </TableCell>

                <TableCell>
                  <div className='flex flex-col'>
                    <span className='text-[#CB0000] text-[14px] font-[600]'>
                      $25.99
                    </span>

                    <span className='text-[#A4A4A4] text-[14px] font-[600] line-through'>
                      $38.10
                    </span>
                  </div>
                </TableCell>

                <TableCell>
                  <span className='text-primary font-bold'>
                    4344
                  </span>
                </TableCell>

                <TableCell>
                  <Rating name="read-only" value={4} readOnly />
                </TableCell>

                <TableCell>
                  <div className='flex items-center gap-2'>

                    <Button className='w-[40px]! h-[40px]! min-w-[40px]! rounded-full! text-gray-900!'>
                      <RiEdit2Line size={20} className='' />
                    </Button>

                    <Button className='w-[40px]! h-[40px]! min-w-[40px]! rounded-full! text-gray-900!'>
                      <IoEyeOutline size={20} className='' />
                    </Button>

                    <Button className='w-[40px]! h-[40px]! min-w-[40px]! rounded-full! text-gray-900!'>
                      <FaRegTrashAlt size={16} className='' />
                    </Button>

                  </div>
                </TableCell>

              </TableRow>
              <TableRow hover >
                <TableCell>
                  <Checkbox {...label} />
                </TableCell>

                <TableCell>
                  <div className='flex items-center gap-3'>
                    <div className='img p-1 bg-white rounded-md'>
                      <Image
                        src='/productImg1.jpg'
                        alt='product image'
                        width={50}
                        height={70}
                        className='object-cover'
                      />
                    </div>

                    <div className='info'>
                      <h3 className='text-[13px] text-gray-800 font-[600]'>
                        Fortune Sunlite Refined Sunflower Oil...
                      </h3>
                      <span className='text-gray-700 text-[13px]'>
                        Lays
                      </span>
                    </div>
                  </div>
                </TableCell>

                <TableCell>
                  Grocery
                </TableCell>

                <TableCell>
                  <div className='flex flex-col'>
                    <span className='text-[#CB0000] text-[14px] font-[600]'>
                      $25.99
                    </span>

                    <span className='text-[#A4A4A4] text-[14px] font-[600] line-through'>
                      $38.10
                    </span>
                  </div>
                </TableCell>

                <TableCell>
                  <span className='text-primary font-bold'>
                    4344
                  </span>
                </TableCell>

                <TableCell>
                  <Rating name="read-only" value={4} readOnly />
                </TableCell>

                <TableCell>
                  <div className='flex items-center gap-2'>

                    <Button className='w-[40px]! h-[40px]! min-w-[40px]! rounded-full! text-gray-900!'>
                      <RiEdit2Line size={20} className='' />
                    </Button>

                    <Button className='w-[40px]! h-[40px]! min-w-[40px]! rounded-full! text-gray-900!'>
                      <IoEyeOutline size={20} className='' />
                    </Button>

                    <Button className='w-[40px]! h-[40px]! min-w-[40px]! rounded-full! text-gray-900!'>
                      <FaRegTrashAlt size={16} className='' />
                    </Button>

                  </div>
                </TableCell>

              </TableRow>

              <TableRow hover >
                <TableCell>
                  <Checkbox {...label} />
                </TableCell>

                <TableCell>
                  <div className='flex items-center gap-3'>
                    <div className='img p-1 bg-white rounded-md'>
                      <Image
                        src='/productImg1.jpg'
                        alt='product image'
                        width={50}
                        height={70}
                        className='object-cover'
                      />
                    </div>

                    <div className='info'>
                      <h3 className='text-[13px] text-gray-800 font-[600]'>
                        Fortune Sunlite Refined Sunflower Oil...
                      </h3>
                      <span className='text-gray-700 text-[13px]'>
                        Lays
                      </span>
                    </div>
                  </div>
                </TableCell>

                <TableCell>
                  Grocery
                </TableCell>

                <TableCell>
                  <div className='flex flex-col'>
                    <span className='text-[#CB0000] text-[14px] font-[600]'>
                      $25.99
                    </span>

                    <span className='text-[#A4A4A4] text-[14px] font-[600] line-through'>
                      $38.10
                    </span>
                  </div>
                </TableCell>

                <TableCell>
                  <span className='text-primary font-bold'>
                    4344
                  </span>
                </TableCell>

                <TableCell>
                  <Rating name="read-only" value={4} readOnly />
                </TableCell>

                <TableCell>
                  <div className='flex items-center gap-2'>

                    <Button className='w-[40px]! h-[40px]! min-w-[40px]! rounded-full! text-gray-900!'>
                      <RiEdit2Line size={20} className='' />
                    </Button>

                    <Button className='w-[40px]! h-[40px]! min-w-[40px]! rounded-full! text-gray-900!'>
                      <IoEyeOutline size={20} className='' />
                    </Button>

                    <Button className='w-[40px]! h-[40px]! min-w-[40px]! rounded-full! text-gray-900!'>
                      <FaRegTrashAlt size={16} className='' />
                    </Button>

                  </div>
                </TableCell>

              </TableRow>

              <TableRow hover >
                <TableCell>
                  <Checkbox {...label} />
                </TableCell>

                <TableCell>
                  <div className='flex items-center gap-3'>
                    <div className='img p-1 bg-white rounded-md'>
                      <Image
                        src='/productImg1.jpg'
                        alt='product image'
                        width={50}
                        height={70}
                        className='object-cover'
                      />
                    </div>

                    <div className='info'>
                      <h3 className='text-[13px] text-gray-800 font-[600]'>
                        Fortune Sunlite Refined Sunflower Oil...
                      </h3>
                      <span className='text-gray-700 text-[13px]'>
                        Lays
                      </span>
                    </div>
                  </div>
                </TableCell>

                <TableCell>
                  Grocery
                </TableCell>

                <TableCell>
                  <div className='flex flex-col'>
                    <span className='text-[#CB0000] text-[14px] font-[600]'>
                      $25.99
                    </span>

                    <span className='text-[#A4A4A4] text-[14px] font-[600] line-through'>
                      $38.10
                    </span>
                  </div>
                </TableCell>

                <TableCell>
                  <span className='text-primary font-bold'>
                    4344
                  </span>
                </TableCell>

                <TableCell>
                  <Rating name="read-only" value={4} readOnly />
                </TableCell>

                <TableCell>
                  <div className='flex items-center gap-2'>

                    <Button className='w-[40px]! h-[40px]! min-w-[40px]! rounded-full! text-gray-900!'>
                      <RiEdit2Line size={20} className='' />
                    </Button>

                    <Button className='w-[40px]! h-[40px]! min-w-[40px]! rounded-full! text-gray-900!'>
                      <IoEyeOutline size={20} className='' />
                    </Button>

                    <Button className='w-[40px]! h-[40px]! min-w-[40px]! rounded-full! text-gray-900!'>
                      <FaRegTrashAlt size={16} className='' />
                    </Button>

                  </div>
                </TableCell>

              </TableRow>
            </TableBody>
          </Table>
        </TableContainer>
      </div>
    </section>
  )
}
