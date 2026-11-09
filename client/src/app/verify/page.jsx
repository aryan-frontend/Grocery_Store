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
        <section className="py-10 w-full bg-gray-100 flex items-center justify-center relative overflow-hidden">
            <div className="container">
                <form onSubmit={handleSubmit} className="bg-white p-10 rounded-lg border border-[rgba(0,0,0,0.1)] w-[500px] m-auto">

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
            </div>

            <div className="circle1 bg-primary opacity-15 w-[400px] h-[400px] rounded-full absolute -bottom-[100px] -left-[15%]"></div>

            <div className="circle2 bg-primary opacity-15 w-[400px] h-[400px] rounded-full absolute -top-[100px] -right-[15%]"></div>
        </section>
    )
}
