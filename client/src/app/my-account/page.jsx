"use client"
import AccountSidebar from '@/components/AccountSidebar'
import { Button, TextField } from '@mui/material'
import React, { useState } from 'react'
import { PhoneInput } from 'react-international-phone';
import 'react-international-phone/style.css';
import { Collapse } from 'react-collapse';

export default function MyAccount() {
    const [phone, setPhone] = useState("");
    const [isOpenChangePasswordBox, setIsOpenChangePasswordBox] = useState(false);
    return (
        <section className='bg-gray-100 py-8'>
            <div className='container'>
                <div className="flex flex-col md:flex-row gap-4 lg:gap-5 items-start">
                <div  className="w-full md:w-[30%] lg:w-[25%] shrink-0">
                    <AccountSidebar />
                </div>


                <div className='wrapper w-full min-w-0 flex-1'>
                    <div className='bg-white shadow-md rounded-md mb-5'>
                        <div className='p-4 flex items-center justify-between gap-4 border-b-[1px] border-[rgba(0,0,0,0.1)]'>
                            <div className='info'>
                                <h4 className='lg:text-[20px] text-[15px] font-[500] text-gray-700'>
                                    My Profile
                                </h4>
                                <p className='text-[14px] text-gray-500'>
                                    All your account information in one place
                                </p>
                            </div>

                            <Button className="!text-primary !border !border-primary !capitalize !font-[600] lg:!px-4 !px-2" onClick={() => setIsOpenChangePasswordBox(!isOpenChangePasswordBox)}>
                                Change Password
                            </Button>
                        </div>

                        <form className='p-5'>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 mb-5">
                                <div className='form-group'>
                                    <TextField
                                        id="fullName"
                                        label="Full Name"
                                        variant="outlined"
                                        size='small'
                                        className='w-full'
                                    />
                                </div>

                                <div className='form-group'>
                                    <TextField
                                        id="email"
                                        label="Email"
                                        variant="outlined"
                                        size='small'
                                        className='w-full'
                                    />
                                </div>

                                <div className='form-group w-full'>
                                    <PhoneInput
                                        value={phone}
                                        onChange={(phone) => setPhone(phone)}
                                    />
                                </div>


                            </div>
                            <Button type='submit' className='btn-g !px-5 w-full lg:w-auto'>Update Profile</Button>
                        </form>
                    </div>
                    <Collapse isOpened={isOpenChangePasswordBox}>
                        <div className='bg-white shadow-md rounded-md'>
                            <div className='p-4 flex items-center justify-between border-b-[1px] border-[rgba(0,0,0,0.1)]'>
                                <div className='info'>
                                    <h4 className='text-[20px] font-[500] text-gray-700'>
                                        Change Password
                                    </h4>
                                    <p className='text-[14px] text-gray-500'>
                                        Update Your Passwod
                                    </p>
                                </div>
                            </div>

                            <form className='p-5'>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 mb-5">
                                    <div className='form-group'>
                                        <TextField
                                            id="oldPassword"
                                            label="Old Password"
                                            variant="outlined"
                                            size='small'
                                            className='w-full'
                                        />
                                    </div>

                                    <div className='form-group'>
                                        <TextField
                                            id="newPassword"
                                            label="New Password"
                                            variant="outlined"
                                            size='small'
                                            className='w-full'
                                        />
                                    </div>

                                    <div className='form-group'>
                                        <TextField
                                            id="email"
                                            label="Confirm Password"
                                            variant="outlined"
                                            size='small'
                                            className='w-full'
                                        />
                                    </div>


                                </div>
                                <Button type='submit' className='btn-g !px-5 w-full lg:w-auto'>Change Password</Button>
                            </form>
                        </div>
                    </Collapse>
                </div>
                </div>
            </div>
        </section>
    )
}
