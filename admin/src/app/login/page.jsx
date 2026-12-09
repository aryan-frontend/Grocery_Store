"use client"
import { MyContext } from '@/context/ThemeProvider'
import { Button, Checkbox, CircularProgress, IconButton } from '@mui/material'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import React, { useContext, useEffect, useState } from 'react'
import { FaEye, FaEyeSlash } from 'react-icons/fa'
import { FcGoogle } from 'react-icons/fc'
import Cookies from 'js-cookie';
import { postData } from '@/utils/api'

const label = {
    inputProps: { 'aria-label': 'Remember Me' }
}

export default function Login() {

    const [isShowPassword, setIsShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [formFields, setFormFields] = useState({
        email: "",
        password: ""
    })

    const context = useContext(MyContext);
    const router = useRouter();

    useEffect(() => {
        const token = Cookies.get("accessToken");
        if (token !== undefined && token !== null && token !== "") {
            router.push("/");
        }
        Cookies.remove("userEmail");
        Cookies.remove("actionType");

    }, [])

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

        if (formFields.password === "") {
            context?.alertBox("error", "Please enter your password");
            return false;
        }


        postData("/api/admin/login", formFields).then((res) => {
            if (res?.error !== true) {
                setIsLoading(false);

                context?.alertBox("success", res?.message);
                Cookies.set('accessToken', res?.data?.accessToken);
                Cookies.set('refreshToken', res?.data?.refreshToken);
                Cookies.set('userEmail', res?.data?.userEmail);
                Cookies.set('userName', res?.data?.userName);


                setFormFields({
                    email: "",
                    password: ""
                });

                context.setIsLogin(true);
                router.push("/");

            } else {
                context?.alertBox("error", res?.message);
                setIsLoading(false);
            }
        })


    }
    return (
        <section className='w-full fixed top-0 left-0 z-100 bg-white'>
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

            <div className='absolute top-0 left-[20%] z-100 w-[60%] h-fit py-[100px]'>
                <h1 className='text-center text-[45px] font-extrabold'>
                    Welcome Back! Sign in with your credentials.
                </h1>

                <div className='flex items-center justify-center py-3'>
                    <Button className='bg-gray-100! px-5! py-2! rounded-full! border! border-[rgba(0,0,0,0.1)]! text-gray-900! font-[500]! capitalize! gap-2 font-bold!'>
                        Sign in with Google <FcGoogle size={20} />
                    </Button>
                </div>

                <div className='w-full flex items-center justify-center gap-3 py-3'>
                    <span className='flex items-center w-[100px] h-[1px] bg-[rgba(0,0,0,0.2)]'></span>

                    <span className='text-[10px] lg:text-[14px] font-[500]'>
                        Or, Sign in with your email
                    </span>

                    <span className='flex items-center w-[100px] h-[1px] bg-[rgba(0,0,0,0.2)]'></span>
                </div>

                <form className='w-[50%] m-auto' onSubmit={handleSubmit}>
                    <div className='form-group mb-3 flex flex-col gap-1'>
                        <span className='text-[15px] text-gray-800'>
                            Email
                        </span>

                        <input
                            type='email'
                            className='w-full h-[40px] border border-[rgba(0,0,0,0.2)] outline-none rounded-sm focus:border-[rgba(0,0,0,0.4)] px-3 text-[14px]'
                            name='email'
                            onChange={onChangeInput}
                            disabled={isLoading === true ? true : false}
                            value={formFields.email}
                        />
                    </div>

                    <div className='form-group mb-3 flex flex-col gap-1 relative'>
                        <span className='text-[15px] text-gray-800'>
                            Password
                        </span>

                        <input
                            className='w-full h-[40px] border border-[rgba(0,0,0,0.2)] outline-none rounded-sm focus:border-[rgba(0,0,0,0.4)] px-3 text-[14px] '
                            type={isShowPassword ? 'text' : 'password'}
                            name='password'
                            onChange={onChangeInput}
                            disabled={isLoading === true ? true : false}
                            value={formFields.password}
                        />

                        <IconButton
                            aria-label="toggle password visibility"
                            size="large"
                            className="!absolute !top-[25px] !right-[5px] z-50"
                            onClick={() => setIsShowPassword(!isShowPassword)}
                        >
                            {isShowPassword
                                ? <FaEyeSlash size={20} />
                                : <FaEye size={20} />
                            }
                        </IconButton>
                    </div>

                    <div className='flex items-center justify-between'>
                        <div className='flex items-center gap-0 -ml-[10px]'>
                            <Checkbox {...label} size='small' />
                            <span className='text-[15px] text-gray-800'>
                                Remember Me
                            </span>
                        </div>

                        <Link
                            href={"/forgot-password"}
                            className='text-primary font-bold text-[15px] hover:text-gray-800'
                        >
                            Forgot Password?
                        </Link>
                    </div>

                    <div className='flex items-center justify-between my-3'>
                        <span className='text-[15px] text-gray-800'>
                            Don't have an account?
                        </span>

                        <Link
                            href={"/register"}
                            className='text-primary font-bold text-[15px] hover:text-gray-800'
                        >
                            Sign Up
                        </Link>
                    </div>

                    <Button
                        type='submit'
                        className='w-full btn-g !py-4 !text-[16px]'
                        disabled={!validateValue}
                    >
                        {
                            isLoading === true ? <CircularProgress /> : 'Sign in'
                        }
                    </Button>
                </form>
            </div>
        </section>
    )
}
