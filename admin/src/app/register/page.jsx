"use client"
import { MyContext } from '@/context/ThemeProvider'
import { Button, CircularProgress, IconButton } from '@mui/material'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import React, { useContext, useState } from 'react'
import { FcGoogle } from 'react-icons/fc'
import Cookies from 'js-cookie';
import { postData } from '@/utils/api'
import { FaEye, FaEyeSlash } from 'react-icons/fa'

const label = {
    inputProps: { 'aria-label': 'Remember Me' }
}


export default function Register() {
    const [isShowPassword, setIsShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [formFields, setFormFields] = useState({
        name: "",
        email: "",
        password: ""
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

        if (formFields.name === "") {
            context?.alertBox("error", "Please enter your full name");
            return false;
        }

        if (formFields.email === "") {
            context?.alertBox("error", "Please enter your email address");
            return false;
        }

        if (formFields.password === "") {
            context?.alertBox("error", "Please enter your password");
            return false;
        }

        postData("/api/admin/register", formFields).then((res) => {
            if (res?.error !== true) {
                setIsLoading(false);

                context?.alertBox("success", res?.message);
                Cookies.set('userEmail', formFields.email);
                Cookies.set('actionType', 'verifyEmail');
                router.push("/verify");

                setFormFields({
                    name: "",
                    email: "",
                    password: ""
                });

                router.push("/verify");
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

            <div className='absolute top-0 left-[20%] z-100 w-[60%] m-auto h-fit py-[100px]'>
                <h1 className='text-center text-[45px] font-extrabold'>
                    Join us today! Get special benefits and stay up-to-date.
                </h1>

                <div className='flex items-center justify-center py-3'>
                    <Button className='bg-gray-100! px-5! py-2! rounded-full! border! border-[rgba(0,0,0,0.1)]! text-gray-900! font-[500]! capitalize! gap-2 font-bold!'>
                        Sign in with Google <FcGoogle size={20} />
                    </Button>
                </div>

                <div className='w-full flex items-center justify-center gap-3 py-3'>
                    <span className='flex items-center w-[100px] h-[1px] bg-[rgba(0,0,0,0.2)]'></span>

                    <span className='text-[10px] lg:text-[14px] font-[500]'>
                        Or, Sign Up with your email
                    </span>

                    <span className='flex items-center w-[100px] h-[1px] bg-[rgba(0,0,0,0.2)]'></span>
                </div>

                <form className='w-[50%] m-auto' onSubmit={handleSubmit}>

                    <div className='form-group mb-3 flex flex-col gap-1'>
                        <span className='text-[15px] text-gray-800'>
                            Full Name
                        </span>

                        <input
                            type='text'
                            className='w-full h-[40px] border border-[rgba(0,0,0,0.2)] outline-none rounded-sm focus:border-[rgba(0,0,0,0.4)] px-3 text-[14px]'
                            name='name'
                            onChange={onChangeInput}
                            disabled={isLoading === true ? true : false}
                            value={formFields.name}
                        />
                    </div>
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
                            type={isShowPassword ? 'text' : 'password'}
                            className='w-full h-[40px] border border-[rgba(0,0,0,0.2)] outline-none rounded-sm focus:border-[rgba(0,0,0,0.4)] px-3 text-[14px]'
                            name='password'
                            onChange={onChangeInput}
                            disabled={isLoading === true ? true : false}
                            value={formFields.password}
                        />

                        <IconButton
                            aria-label="toggle password visibility"
                            size="large"
                            className="!absolute top-[25px] right-[5px] z-50"
                            onClick={() => setIsShowPassword(!isShowPassword)}
                        >
                            {isShowPassword
                                ? <FaEyeSlash size={20} />
                                : <FaEye size={20} />
                            }
                        </IconButton>
                    </div>

                    <div className='flex items-center justify-between my-3'>
                        <span className='text-[15px] text-gray-800'>
                            Already have an account?{" "}
                        </span>

                        <Link
                            href={"/login"}
                            className='text-primary font-bold text-[15px] hover:text-gray-800'
                        >
                            Sign in
                        </Link>
                    </div>

                    <Button className='btn-g !px-7 w-full!' type='submit' disabled={!validateValue}>
                        {
                            isLoading === true ? <CircularProgress /> : 'Sign In'
                        }
                    </Button>
                </form>
            </div>
        </section>
    )
}
