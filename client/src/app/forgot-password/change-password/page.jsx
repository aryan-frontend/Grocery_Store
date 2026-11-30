"use client"
import { MyContext } from '@/context/ThemeProvider';
import { postData } from '@/utils/api';
import { Button, CircularProgress, TextField } from '@mui/material';
import Cookies from 'js-cookie';
import Link from 'next/link';
import { useRouter } from "next/navigation";
import React, { useContext, useEffect, useState } from 'react'

export default function ChangePassword() {

    const [isLoading, setIsLoading] = useState(false);
    const [formFields, setFormFields] = useState({
        email: Cookies.get('userEmail'),
        newPassword: "",
        confirmPassword: ""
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

    useEffect(() => {
        Cookies.remove('actionType');
    }, [])

    const validateValue = Object.values(formFields).every(el => el);

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log(formFields);
        setIsLoading(true);

        if (formFields.newPassword === "") {
            context?.alertBox("error", "Please enter your new password");
            return false;
        }

        if (formFields.confirmPassword === "") {
            context?.alertBox("error", "Please enter your confirm password");
            return false;
        }

        postData("/api/user/forgot-password/change-password", formFields).then((res) => {
            if (res?.error !== true) {
                setTimeout(() => {
                    setIsLoading(false);
                    Cookies.remove('userEmail');
                    router.push("/login");
                }, 1000)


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
                        Change Password?
                    </h1>


                    <form onSubmit={handleSubmit}>
                        <div className="my-4 w-full">
                            <TextField
                                id="newPassword"
                                label="New Password"
                                variant="outlined"
                                className="w-full"
                                type="password"
                                name='newPassword'
                                onChange={onChangeInput}
                                disabled={isLoading === true ? true : false}
                                value={formFields.newPassword}
                            />
                        </div>

                        <div className="my-4 w-full">
                            <TextField
                                id="confirmPassword"
                                label="Confirm Password"
                                variant="outlined"
                                className="w-full"
                                type="password"
                                name='confirmPassword'
                                onChange={onChangeInput}
                                disabled={isLoading === true ? true : false}
                                value={formFields.confirmPassword}
                            />
                        </div>


                        <div className="my-4 w-full relative">

                            <Button
                                type='submit'
                                className='w-full btn-g !py-4 !text-[16px]'
                                disabled={!validateValue}
                            >
                                {
                                    isLoading === true ? <CircularProgress /> : 'Submit'
                                }
                            </Button>
                        </div>
                    </form>

                </div>
            </div>

            <div className="circle1 bg-primary opacity-15 w-[400px] h-[400px] rounded-full absolute -bottom-[100px] -left-[15%]"></div>

            <div className="circle2 bg-primary opacity-15 w-[400px] h-[400px] rounded-full absolute -top-[100px] -right-[15%]"></div>
        </section>
    )
}
