"use client"
import { OtpBox } from '@/components/OtpBox';
import { Button } from '@mui/material'
import Link from 'next/link';
import React, { useState } from 'react'
import { GoArrowLeft } from 'react-icons/go';

export default function VerifyOTP() {

    const [otp, setOtp] = useState("");

    const handleChangeOTP = (value) => {
        setOtp(value)
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        alert(otp)
    }
    return (
        <section className='w-full min-h-screen fixed top-0 left-0 z-100 bg-white overflow-hidden'>
            <img
                src="/patern1.png"
                alt="image"
                className='w-full h-fit object-cover opacity-100'
            />

            <div className='w-full fixed top-0 left-0 py-3'>
                <div className='w-[90%] m-auto flex items-center justify-between'>
                    <img src="/logo.png" alt="logo" />

                    <div className='flex items-center gap-3'>
                        <Link href={"/login"}>
                            <Button className='bg-gray-100! px-5! py-2! rounded-full! border! border-[rgba(0,0,0,0.1)]! text-gray-900 font-[500]!'>
                                LOGIN
                            </Button>
                        </Link>

                        <Link href={"/register"}>
                            <Button className='px-5! py-2! rounded-full! border! border-[rgba(0,0,0,0.1)]! text-gray-900! font-[500]!'>
                                SIGN UP
                            </Button>
                        </Link>
                    </div>
                </div>
            </div>

            <form onSubmit={handleSubmit} className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 bg-white flex flex-col items-center justify-center p-10 rounded-lg border border-[rgba(0,0,0,0.1)] w-[500px] max-w-[90%]">

                <div className='text-center'>
                    <img src="/verifyImg.jpg" alt="image" width={100} height={100} className='m-auto' />
                </div>

                <h1 className="text-center text-[20px] font-[600] text-gray-800 my-4">
                    Verify OTP
                </h1>

                <h2 className='text-center text-[18px] '>OTP send to <span className='text-primary font-[600] mb-6'>aryan.pounikar12@gmail.com</span></h2>

                <div className='flex items-center justify-center my-6'>
                    <OtpBox length={6} onChange={handleChangeOTP} />
                </div>


                <div className="my-4 w-full relative">
                    <Button type='submit' className="w-full btn-g !py-4 !text-[16px]">
                        Verify OTP
                    </Button>
                </div>

                <div className="text-center flex">
                    <Link
                        href={"/login"}
                        className="text-center text-primary hover:text-secondary font-[600] flex items-center m-auto gap-1"
                    >
                        <GoArrowLeft size={20} />
                        Back to login
                    </Link>
                </div>
            </form>


        </section >
    )
}
