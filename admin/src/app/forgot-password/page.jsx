import { Button, TextField } from '@mui/material'
import Link from 'next/link';
import React from 'react'
import { GoArrowLeft } from 'react-icons/go';

export default function ForgotPassword() {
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

            <section className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 bg-white flex flex-col items-center justify-center p-10 rounded-lg border border-[rgba(0,0,0,0.1)] w-[500px] max-w-[90%]">
                   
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

                
            </section>
        </section >
    )
}
