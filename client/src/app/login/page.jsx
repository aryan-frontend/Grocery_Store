"use client"
import { MyContext } from '@/context/ThemeProvider';
import { postData } from '@/utils/api';
import { Button, CircularProgress, IconButton, TextField } from '@mui/material'
import Link from 'next/link';
import { useRouter } from "next/navigation";
import React, { useContext, useEffect, useState } from 'react'
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import { FcGoogle } from 'react-icons/fc';
import Cookies from 'js-cookie';
import { getAuth, signInWithPopup, GoogleAuthProvider } from "firebase/auth";
import { firebaseApp } from "@/firebase";
import toast from 'react-hot-toast';

const auth = getAuth(firebaseApp);
const googleProvider = new GoogleAuthProvider();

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


        postData("/api/user/login", formFields).then((res) => {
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

    // const signInWithGoogle = () => {
    //     signInWithPopup(auth, googleProvider)
    //         .then((result) => {

    //             const credential = GoogleAuthProvider.credentialFromResult(result);
    //             const token = credential.accessToken;
    //             const user = result.user;

    //             const fields = {
    //                 name: user?.providerData[0]?.displayName,
    //                 email: user?.providerData[0]?.email,
    //                 password: null,
    //                 avatar: user?.providerData[0]?.photoURL,
    //                 mobile: user?.providerData[0]?.phoneNumber,
    //                 verify_Email: true,
    //                 signInWithGoogle: true
    //             };

    //             postData("/api/user/authWithGoogle", fields).then((res) => {
    //                 if (res?.error !== true) {
    //                     setIsLoading(false);

    //                     context?.alertBox("success", res?.message);
    //                     Cookies.set('accessToken', res?.data?.accessToken);
    //                     Cookies.set('refreshToken', res?.data?.refreshToken);
    //                     Cookies.set('userEmail', res?.data?.userEmail);
    //                     Cookies.set('userName', res?.data?.userName);


    //                     setFormFields({
    //                         email: "",
    //                         password: ""
    //                     });

    //                     context.setIsLogin(true);
    //                     router.push("/");

    //                 } else {
    //                     context?.alertBox("error", res?.message);
    //                     setIsLoading(false);
    //                 }
    //             })

    //         })
    //         .catch((error) => {

    //             const errorCode = error.code;
    //             const errorMessage = error.message;
    //             const email = error.customData?.email;
    //             const credential = GoogleAuthProvider.credentialFromError(error);
    //             console.log(errorCode);
    //             console.log(errorMessage);
    //             console.log(email);
    //         });
    // }

    const signInWithGoogle = async () => {
        try {
            setIsLoading(true);

            const result = await signInWithPopup(auth, googleProvider);

            const user = result.user;

            const fields = {
                name: user.displayName,
                email: user.email,
                avatar: user.photoURL,
                mobile: user.phoneNumber || ""
            };

            const res = await postData(
                "/api/user/authWithGoogle",
                fields
            );

            console.log("Backend Response:", res);

            if (res?.success) {

                // Save tokens if your application uses client-side cookies
                Cookies.set("accessToken", res.data.accessToken);
                Cookies.set("refreshToken", res.data.refreshToken);

                context?.setIsLogin(true);

                toast.success("Login successfully!");

                router.push("/");
            } else {
                toast.error(res?.message || "Google login failed");
            }

        } catch (error) {
            console.error("Google Login Error:", error);
            toast.error("Something went wrong");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <section className="py-8 sm:py-10 md:py-14 w-full min-h-[calc(100vh-100px)] bg-gray-100 flex items-center justify-center relative overflow-hidden">

            <div className="container relative z-10 px-4 sm:px-6">

                <div className="bg-white p-5 sm:p-8 md:p-10 rounded-lg border border-[rgba(0,0,0,0.1)] w-full max-w-[500px] mx-auto">

                    <h1 className="text-center text-lg sm:text-xl font-semibold text-gray-800 mb-6">
                        Login to your account
                    </h1>

                    <form onSubmit={handleSubmit}>
                        <div className="my-4 w-full">
                            <TextField
                                id="email"
                                label="Email"
                                variant="outlined"
                                className="w-full"
                                type="email"
                                size="medium"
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

                        <div className="py-1">
                            <Link
                                href="/forgot-password"
                                className="text-sm sm:text-base font-medium text-gray-700 hover:text-primary"
                            >
                                Forgot Password?
                            </Link>
                        </div>

                        <div className="my-4 w-full">
                            <Button
                                type='submit'
                                className='w-full btn-g !py-4 !text-[16px]'
                                disabled={!validateValue}
                            >
                                {
                                    isLoading === true ? <CircularProgress /> : 'Login'
                                }
                            </Button>
                        </div>

                        <div className="text-center text-sm sm:text-[15px] text-gray-600 mb-4">
                            <span>
                                Not Registered?{" "}
                                <Link
                                    href="/register"
                                    className="text-primary hover:text-secondary font-semibold"
                                >
                                    Sign Up
                                </Link>
                            </span>
                        </div>

                        <div className="text-center text-sm sm:text-[15px] text-gray-600 mb-3">
                            Or continue with social account
                        </div>

                        <Button
                            onClick={signInWithGoogle}
                            loading={false}
                            loadingPosition="end"
                            startIcon={<FcGoogle />}
                            variant="outlined"
                            size="large"
                            className="w-full !bg-gray-200 !text-gray-800 !font-semibold !py-2.5 sm:!py-3 !text-sm sm:!text-base !border !border-[rgba(0,0,0,0.1)]"
                        >
                            Sign in with Google
                        </Button>
                    </form>
                </div>
            </div>


            <div className="circle1 bg-primary opacity-15 w-[180px] h-[180px] sm:w-[280px] sm:h-[280px] md:w-[400px] md:h-[400px] rounded-full absolute -bottom-[60px] sm:-bottom-[100px] -left-[10%] sm:-left-[15%]"></div>

            <div className="circle2 bg-primary opacity-15 w-[180px] h-[180px] sm:w-[280px] sm:h-[280px] md:w-[400px] md:h-[400px] rounded-full absolute -top-[60px] sm:-top-[100px] -right-[10%] sm:-right-[15%]"></div>

        </section>
    )
}