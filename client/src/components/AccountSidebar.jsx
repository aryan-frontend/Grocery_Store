"use client"
import { Button } from '@mui/material'
import Link from 'next/link'
import React from 'react'
import { BsBagCheck } from 'react-icons/bs'
import { FaCloudUploadAlt, FaRegUser } from 'react-icons/fa'
import { FaRegHeart } from 'react-icons/fa6'
import { FiMapPin } from 'react-icons/fi'
import { IoMdLogOut } from 'react-icons/io'
import { usePathname } from "next/navigation";

export default function AccountSidebar() {

    const Navinks = [
        {
            name: "My Profile",
            href: "/my-account",
            icon: <FaRegUser size={20} />
        },
        {
            name: "Address",
            href: "/address",
            icon: <FiMapPin size={20} />
        },
        {
            name: "My List",
            href: "/my-list",
            icon: <FaRegHeart size={20} />
        },
        {
            name: "My Orders",
            href: "/my-orders",
            icon: <BsBagCheck size={20} />
        }
    ];

    const pathname = usePathname();


    return (
        <aside className='accountSidebar w-[100%]  bg-white shadow-md rounded-md'>
            <div className='profileSection p-5 pb-0'>
                <div className='profileImg w-[100px] h-[100px] rounded-full overflow-hidden m-auto relative group'>
                    <img
                        src={"/profileImg.jpg"}
                        alt='profile image'
                        className='w-full h-full object-cover'
                    />

                    <div className='overlay w-full h-full rounded-full bg-[rgba(0,0,0,0.7)] z-50 absolute top-0 left-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all'>
                        <FaCloudUploadAlt
                            size={30}
                            className='text-white'
                        />

                        <input
                            type='file'
                            className='w-full h-full absolute top-0 left-0 z-50 opacity-0'
                        />
                    </div>
                </div>

                <div className='text-center mt-3'>
                    <h4 className='text-[18px] font-[600] text-gray-700'>
                        ARYAN POUNIKAR
                    </h4>

                    <p className='text-[14px] text-gray-600'>
                        aryan.pounikar13@gmail.com
                    </p>
                </div>
            </div>

            <div className='bg-[#f1f1f1] mt-4 flex flex-col gap-[2px] myAcc'>

                {
                    Navinks?.map((item, index) => {
                        const isActive = pathname === item.href;
                        return (
                            <Link href={item.href} className='flex' key={index}>
                                <Button
                                    className={`!text-gray-600 !capitalize !w-full !justify-start !px-5 !py-[8px] gap-2 !text-[15px] !font-[600] ${isActive === true && 'active'
                                        }`}
                                >
                                    {item.icon} {item.name}
                                </Button>
                            </Link>
                        );
                    })
                }

                <div className='bg-gray-100 flex flex-col'>
                    <Link href={""} className='flex'>
                        <Button className='!text-gray-600 !capitalize !w-full !justify-start !px-5 !py-2 gap-2 !text-[15px] !font-[600]'>
                            <IoMdLogOut size={20} /> Logout
                        </Button>
                    </Link>
                </div>

            </div>
        </aside>
    )
}
