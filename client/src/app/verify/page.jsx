"use client"
import { OtpBox } from '@/components/OtpBox';
import { MyContext } from '@/context/ThemeProvider';
import { Button, CircularProgress } from '@mui/material'
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import React, { useContext, useEffect, useState } from 'react'
import { GoArrowLeft } from 'react-icons/go';
import Cookies from 'js-cookie';
import { postData } from '@/utils/api';

export default function VerifyOTP() {

    const [timeLeft, setTimeLeft] = useState(120); // 2 minutes
    const [expired, setExpired] = useState(false);
    const [otp, setOtp] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const context = useContext(MyContext);
    const router = useRouter();

    const handleChangeOTP = (value) => {
        setOtp(value)
    }

    // OTP countdown timer
    useEffect(() => {
        if (timeLeft === 0) {
            setExpired(true);
            return;
        }

        const timer = setTimeout(() => {
            setTimeLeft(timeLeft - 1);
        }, 1000);

        return () => clearTimeout(timer);

    }, [timeLeft]);

    const handleSubmit = (e) => {
        e.preventDefault();

        const actionType = Cookies.get('actionType');

        if (actionType === "verifyEmail") {

            postData("/api/user/verifyEmail", {
                email: Cookies.get('userEmail'),
                otp: otp
            }).then((res) => {

                if (res.error === false) {
                    context?.alertBox("success", res?.message);

                    Cookies.remove("userEmail");
                    Cookies.remove("actionType");

                    router.push("/login");
                }

            })
        }

        if (actionType === "forgot-password") {
            postData("/api/user/verify-forgot-password-otp", {
                email: Cookies.get("userEmail"),
                otp: otp
            }).then((res) => {
                if (res?.error === false) {
                    context.alertBox("success", res?.message);
                    router.push("/forgot-password/change-password");
                    
                } else {
                    context.alertBox("error", res?.message);
                    setIsLoading(false);
                }
            });
        }
    }

    const resendOTP = () => {
        postData("/api/user/resend-otp", {
            email: Cookies.get("userEmail")
        }).then((res) => {
            if (res?.error === false) {
                context.alertBox("success", res?.message);

                setTimeLeft(120);
                setExpired(false);
                setOtp("");
            }
        });
    };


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

                    <h2 className='text-center text-[18px] '>OTP send to <span className='text-primary font-[600] mb-6'>{Cookies.get('userEmail')}</span></h2>

                    <div className='flex items-center justify-center my-6'>
                        <OtpBox length={6} onChange={handleChangeOTP} />
                    </div>

                    <div className="flex">
                        {
                            expired ?
                                <span
                                    className="text-primary font-bold text-[15px] ml-auto cursor-pointer"
                                    onClick={resendOTP}
                                >
                                    Resend Otp
                                </span>
                                :
                                <>
                                    <b className="ml-auto">
                                        {String(Math.floor(timeLeft / 60)).padStart(2, "0")}:
                                        {String(timeLeft % 60).padStart(2, "0")}
                                    </b>
                                </>
                        }
                    </div>


                    <div className='mt-4 w-full relative'>
                        <Button
                            type='submit'
                            className='w-full btn-g !py-4 !text-[16px]'
                        >
                            {
                                isLoading === true ? <CircularProgress /> : 'Verify'
                            }
                        </Button>
                    </div>

                    <div className="text-center flex my-4">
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
