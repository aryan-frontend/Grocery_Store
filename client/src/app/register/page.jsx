"use client"
import { MyContext } from '@/context/ThemeProvider';
import { postData } from '@/utils/api';
import { Button, CircularProgress, IconButton, TextField } from '@mui/material'
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import React, { useContext, useState } from 'react'
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import { FcGoogle } from 'react-icons/fc';
import Cookies from 'js-cookie';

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

        postData("/api/user/register", formFields).then((res) => {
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
        <section className="py-8 sm:py-10 md:py-14 w-full min-h-[calc(100vh-100px)] bg-gray-100 flex items-center justify-center relative overflow-hidden">

            <div className="container relative z-10 px-4 sm:px-6">

                <div className="bg-white p-5 sm:p-8 md:p-10 rounded-lg border border-[rgba(0,0,0,0.1)] w-full max-w-[500px] mx-auto">
                    <form onSubmit={handleSubmit} >
                        <h1 className="text-center text-lg sm:text-xl font-semibold text-gray-800 mb-6">
                            Register with a new account
                        </h1>
                        <div className="my-4 w-full">
                            <TextField
                                id="fullName"
                                label="Full Name"
                                variant="outlined"
                                className="w-full"
                                fullWidth
                                name='name'
                                onChange={onChangeInput}
                                disabled={isLoading === true ? true : false}
                                value={formFields.name}
                            />
                        </div>

                        <div className="my-4 w-full">
                            <TextField
                                id="email"
                                label="Email"
                                variant="outlined"
                                className="w-full"
                                type="email"
                                fullWidth
                                name='email'
                                onChange={onChangeInput}
                                disabled={isLoading === true ? true : false}
                                value={formFields.email}
                            />
                        </div>

                        <div className="my-4 w-full relative">
                            <TextField
                                id="passwordField"
                                label="Password"
                                variant="outlined"
                                className="w-full"
                                type={isShowPassword ? 'text' : 'password'}
                                fullWidth
                                name='password'
                                onChange={onChangeInput}
                                disabled={isLoading === true ? true : false}
                                value={formFields.password}
                            />

                            <IconButton
                                aria-label="toggle password visibility"
                                size="large"
                                className="!absolute top-[5px] right-[5px] z-50"
                                onClick={() => setIsShowPassword(!isShowPassword)}
                            >
                                {isShowPassword
                                    ? <FaEyeSlash size={20} />
                                    : <FaEye size={20} />
                                }
                            </IconButton>
                        </div>
                        <div className='mt-4 w-full relative'>
                            <Button
                                type='submit'
                                className='w-full btn-g !py-4 !text-[16px]'
                                disabled={!validateValue}
                            >
                                {
                                    isLoading === true ? <CircularProgress /> : 'Register'
                                }
                            </Button>
                        </div>
                        <div className="text-center text-sm sm:text-[15px] text-gray-600 my-4">
                            <span>
                                Already have an account?{" "}
                                <Link
                                    href="/login"
                                    className="text-primary hover:text-secondary font-semibold"
                                >
                                    Login
                                </Link>
                            </span>
                        </div>
                        <div className="text-center text-sm sm:text-[15px] text-gray-600 mb-3">
                            Or continue with social account
                        </div>


                        <Button
                            loading={false}
                            loadingPosition="end"
                            startIcon={<FcGoogle />}
                            variant="outlined"
                            size="large"
                            className="w-full !bg-gray-200 !text-gray-800 !font-semibold !py-2.5 sm:!py-3 !text-sm sm:!text-base !border !border-[rgba(0,0,0,0.1)]"
                        >
                            Sign up with Google
                        </Button>
                    </form>
                </div>
            </div>
            <div className="circle1 bg-primary opacity-15 w-[180px] h-[180px] sm:w-[280px] sm:h-[280px] md:w-[400px] md:h-[400px] rounded-full absolute -bottom-[60px] sm:-bottom-[100px] -left-[10%] sm:-left-[15%]"></div>

            <div className="circle2 bg-primary opacity-15 w-[180px] h-[180px] sm:w-[280px] sm:h-[280px] md:w-[400px] md:h-[400px] rounded-full absolute -top-[60px] sm:-top-[100px] -right-[10%] sm:-right-[15%]"></div>

        </section>
    )
}