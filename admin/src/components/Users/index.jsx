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
import { MdOutlineDateRange, MdOutlineMail, MdOutlinePhone } from 'react-icons/md';
const label = { slotProps: { input: { 'aria-label': 'Checkbox demo' } } };

const columns = [
  { id: 'ID', label: 'ID', minWidth: 90 },
  { id: 'USER', label: 'USER', minWidth: 300 },
  { id: 'PHONE NUMBER', label: 'PHONE NUMBER', minWidth: 100 },
  { id: 'CREATED', label: 'CREATED', minWidth: 100 },
  { id: 'ACTION', label: 'ACTION', minWidth: 100 },

];


export const UsersComponent = () => {

  const [page, setPage] = React.useState(0);
  const [rowsPerPage, setRowsPerPage] = React.useState(10);

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(+event.target.value);
    setPage(0);
  };


  return (
    <section className='w-full py-2'>
      <div className='w-full p-4 rounded-md shadow-md bg-white mt-3'>
        <div className='flex items-center justify-between mb-3'>
          <div className='col w-[200px]'>
            <h6 className='mb-1 text-[18px] text-gray-700 font-[600]'>Users</h6>
          </div>

          <div className='col'>
            <Search placeholder="Search user..." width="400px" />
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
                        src="/profileImg.jpg"
                        alt="product image"
                        width={50}
                        height={70}
                        className='object-cover'
                      />
                    </div>

                    <div className='info'>
                      <h3 className='text-[13px] text-gray-800 font-[600]'>
                        Rinku Verma
                      </h3>

                      <span className='text-gray-700 text-[13px] flex items-center gap-1'>
                        <MdOutlineMail size={20} />
                        rinkuv37@gmail.com
                      </span>
                    </div>
                  </div>
                </TableCell>



                <TableCell>
                  <div className='flex items-center gap-1'>
                    <MdOutlinePhone size={20} />
                    <span className='text-gray-700 text-[13px]'>
                      +91 9873798202
                    </span>
                  </div>
                </TableCell>

                <TableCell>
                  <div className='flex items-center gap-1'>
                    <MdOutlineDateRange size={20} />
                    <span className='text-gray-700 text-[13px]'>
                      2025-06-04
                    </span>
                  </div>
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
                        src="/profileImg.jpg"
                        alt="product image"
                        width={50}
                        height={70}
                        className='object-cover'
                      />
                    </div>

                    <div className='info'>
                      <h3 className='text-[13px] text-gray-800 font-[600]'>
                        Rinku Verma
                      </h3>

                      <span className='text-gray-700 text-[13px] flex items-center gap-1'>
                        <MdOutlineMail size={20} />
                        rinkuv37@gmail.com
                      </span>
                    </div>
                  </div>
                </TableCell>



                <TableCell>
                  <div className='flex items-center gap-1'>
                    <MdOutlinePhone size={20} />
                    <span className='text-gray-700 text-[13px]'>
                      +91 9873798202
                    </span>
                  </div>
                </TableCell>

                <TableCell>
                  <div className='flex items-center gap-1'>
                    <MdOutlineDateRange size={20} />
                    <span className='text-gray-700 text-[13px]'>
                      2025-06-04
                    </span>
                  </div>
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
                        src="/profileImg.jpg"
                        alt="product image"
                        width={50}
                        height={70}
                        className='object-cover'
                      />
                    </div>

                    <div className='info'>
                      <h3 className='text-[13px] text-gray-800 font-[600]'>
                        Rinku Verma
                      </h3>

                      <span className='text-gray-700 text-[13px] flex items-center gap-1'>
                        <MdOutlineMail size={20} />
                        rinkuv37@gmail.com
                      </span>
                    </div>
                  </div>
                </TableCell>



                <TableCell>
                  <div className='flex items-center gap-1'>
                    <MdOutlinePhone size={20} />
                    <span className='text-gray-700 text-[13px]'>
                      +91 9873798202
                    </span>
                  </div>
                </TableCell>

                <TableCell>
                  <div className='flex items-center gap-1'>
                    <MdOutlineDateRange size={20} />
                    <span className='text-gray-700 text-[13px]'>
                      2025-06-04
                    </span>
                  </div>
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
                        src="/profileImg.jpg"
                        alt="product image"
                        width={50}
                        height={70}
                        className='object-cover'
                      />
                    </div>

                    <div className='info'>
                      <h3 className='text-[13px] text-gray-800 font-[600]'>
                        Rinku Verma
                      </h3>

                      <span className='text-gray-700 text-[13px] flex items-center gap-1'>
                        <MdOutlineMail size={20} />
                        rinkuv37@gmail.com
                      </span>
                    </div>
                  </div>
                </TableCell>



                <TableCell>
                  <div className='flex items-center gap-1'>
                    <MdOutlinePhone size={20} />
                    <span className='text-gray-700 text-[13px]'>
                      +91 9873798202
                    </span>
                  </div>
                </TableCell>

                <TableCell>
                  <div className='flex items-center gap-1'>
                    <MdOutlineDateRange size={20} />
                    <span className='text-gray-700 text-[13px]'>
                      2025-06-04
                    </span>
                  </div>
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
                        src="/profileImg.jpg"
                        alt="product image"
                        width={50}
                        height={70}
                        className='object-cover'
                      />
                    </div>

                    <div className='info'>
                      <h3 className='text-[13px] text-gray-800 font-[600]'>
                        Rinku Verma
                      </h3>

                      <span className='text-gray-700 text-[13px] flex items-center gap-1'>
                        <MdOutlineMail size={20} />
                        rinkuv37@gmail.com
                      </span>
                    </div>
                  </div>
                </TableCell>



                <TableCell>
                  <div className='flex items-center gap-1'>
                    <MdOutlinePhone size={20} />
                    <span className='text-gray-700 text-[13px]'>
                      +91 9873798202
                    </span>
                  </div>
                </TableCell>

                <TableCell>
                  <div className='flex items-center gap-1'>
                    <MdOutlineDateRange size={20} />
                    <span className='text-gray-700 text-[13px]'>
                      2025-06-04
                    </span>
                  </div>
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
                        src="/profileImg.jpg"
                        alt="product image"
                        width={50}
                        height={70}
                        className='object-cover'
                      />
                    </div>

                    <div className='info'>
                      <h3 className='text-[13px] text-gray-800 font-[600]'>
                        Rinku Verma
                      </h3>

                      <span className='text-gray-700 text-[13px] flex items-center gap-1'>
                        <MdOutlineMail size={20} />
                        rinkuv37@gmail.com
                      </span>
                    </div>
                  </div>
                </TableCell>



                <TableCell>
                  <div className='flex items-center gap-1'>
                    <MdOutlinePhone size={20} />
                    <span className='text-gray-700 text-[13px]'>
                      +91 9873798202
                    </span>
                  </div>
                </TableCell>

                <TableCell>
                  <div className='flex items-center gap-1'>
                    <MdOutlineDateRange size={20} />
                    <span className='text-gray-700 text-[13px]'>
                      2025-06-04
                    </span>
                  </div>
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
