import React from 'react';
import { TbUsers } from "react-icons/tb";
import { GoGift } from "react-icons/go";
import { LiaProductHunt } from "react-icons/lia";
import Box from './Box';
import { MdOutlineCategory } from 'react-icons/md';

export default function DashboardBoxes() {
  return (
    <div className='grid grid-cols-4 gap-6'>

      <Box
        title="Total Users"
        count="4345"
        icon={<TbUsers size={40} className='!text-white ml-auto' />}
        bg="bg-[#10b981]"
        link="/users"
      />

      <Box
        title="Total Orders"
        count="345"
        icon={<GoGift size={40} className='!text-white ml-auto' />}
        bg="bg-[#3872fa]"
        link="/orders"
      />

      <Box
        title="Total Products"
        count="3654"
        icon={<LiaProductHunt size={40} className='!text-white ml-auto' />}
        bg="bg-[#4f49e4]"
        link="/products"
      />

      <Box
        title="Total Category"
        count="15"
        icon={<MdOutlineCategory size={40} className='!text-white ml-auto' />}
        bg="bg-[#f22c61]"
        link="/category"
      />

    </div>
  )
}
