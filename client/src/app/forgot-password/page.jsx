"use client"
import { MyContext } from '@/context/ThemeProvider';
import { Button, CircularProgress, TextField } from '@mui/material'
import Link from 'next/link';
import { useRouter } from "next/navigation";
import React, { useContext, useState } from 'react'
import { GoArrowLeft } from 'react-icons/go';
import Cookies from 'js-cookie';
import { postData } from '@/utils/api';

export default function ForgotPassword() {

    const [isLoading, setIsLoading] = useState(false);
    const [formFields, setFormFields] = useState({
        email: "",
    })

    const context = useContext(MyContext);
    const router = useRouter();

    const onChangeInput = (e) => {
        const { name, value } = e.target;
        setFormFields(() => {
            return {
                ...formFields,
                [name]: value
            }
        })
    }

    const validateValue = Object.values(formFields).every(el => el);

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log(formFields);
        setIsLoading(true);

        if (formFields.email === "") {
            context?.alertBox("error", "Please enter your email address");
            return false;
        }

        Cookies.set("actionType", "forgot-password");
        Cookies.set("userEmail", formFields.email);

        postData("/api/user/forgot-password", formFields).then((res) => {
            if (res?.error !== true) {
                setIsLoading(false);
                router.push("/verify");
            } else {
                context?.alertBox("error", res?.message);
                setIsLoading(false);
            }
        });
    }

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

                    <form onSubmit={handleSubmit}>
                        <div className="my-4 w-full">
                            <TextField
                                id="email"
                                label="Email Id"
                                variant="outlined"
                                className="w-full"
                                type="email"
                                name='email'
                                onChange={onChangeInput}
                                disabled={isLoading === true ? true : false}
                                value={formFields.email}
                            />
                        </div>

                        <div className="my-4 w-full relative">
                                <Button
                                    type="submit"
                                    className="w-full btn-g !py-4 !text-[16px]"
                                    disabled={!validateValue || isLoading}
                                >
                                    {isLoading ? <CircularProgress size={24} /> : "Submit"}
                                </Button>
                        </div>
                    </form>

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
