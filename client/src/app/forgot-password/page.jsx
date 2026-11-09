"use client"
import { Button, TextField } from '@mui/material'
import Link from 'next/link';
import React from 'react'
import { GoArrowLeft } from 'react-icons/go';
export default function ForgotPassword() {

    return (
        <section className="py-10 w-full bg-gray-100 flex items-center justify-center relative overflow-hidden">
            <div className="container">
                <div className="bg-white p-10 rounded-lg border border-[rgba(0,0,0,0.1)] w-[500px] m-auto">

                    <div className='text-center'>
                        <img src="/forgotPassImg.png" alt="image" className='m-auto' />

                    </div>
                    <h1 className="text-center text-[20px] font-[600] text-gray-800 my-4">
                        Forgot Password?
                    </h1>

                    <p className='text-center mx-5 text-[14px] text-gray-700'>
                        Enter your registered email address and we'll send you a
                        One-Time Password (OTP) to reset your password.
                    </p>


                    <div className="my-4 w-full">
                        <TextField
                            id="email"
                            label="Email Id"
                            variant="outlined"
                            className="w-full"
                            type="email"
                        />
                    </div>

                    <div className="my-4 w-full relative">
                        <Link href={"/verify"}>

                            <Button className="w-full btn-g !py-4 !text-[16px]">
                                Submit
                            </Button>

                        </Link>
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
                </div>
            </div>

            <div className="circle1 bg-primary opacity-15 w-[400px] h-[400px] rounded-full absolute -bottom-[100px] -left-[15%]"></div>

            <div className="circle2 bg-primary opacity-15 w-[400px] h-[400px] rounded-full absolute -top-[100px] -right-[15%]"></div>
        </section>
    )
}
