"use client"
import { Button, FormControl, FormControlLabel, FormLabel, Radio, RadioGroup, TextField } from '@mui/material'
import Link from 'next/link'
import React, { useContext, useState } from 'react'
import { AiOutlineYoutube } from 'react-icons/ai'
import { BiSupport } from 'react-icons/bi'
import { BsWalletFill } from 'react-icons/bs'
import { FaFacebook, FaInstagram, FaPinterestP } from 'react-icons/fa'
import { IoChatboxOutline } from 'react-icons/io5'
import { LiaGiftSolid, LiaShippingFastSolid } from 'react-icons/lia'
import { PiKeyReturnLight } from 'react-icons/pi'
import Drawer from '@mui/material/Drawer';
import { MyContext } from '@/context/ThemeProvider'
import { PhoneInput } from 'react-international-phone';
import 'react-international-phone/style.css';

export const Footer = () => {
    const [phone, setPhone] = useState("");
    const context = useContext(MyContext);


    return (
        <>
            <footer className='bg-[#fafafa] py-8 pb-0'>
                <div className='container'>

                    <div className='grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-y-6 gap-x-2 py-4 lg:py-8 px-2 lg:px-5'>

                        <div className='flex items-center justify-center flex-col group text-center'>
                            <LiaShippingFastSolid className='text-[25px] lg:text-[40px] transition-all duration-300 group-hover:text-primary group-hover:-translate-y-1' />
                            <h3 className='text-[12px] sm:text-[14px] lg:text-[16px] font-[600] mt-2 lg:mt-3'>
                                Free Shipping
                            </h3>
                            <p className='text-[10px] sm:text-[11px] lg:text-[12px] font-[500] text-gray-700'>
                                For all Orders Over $100
                            </p>
                        </div>

                        <div className='flex items-center justify-center flex-col group text-center'>
                            <PiKeyReturnLight className='text-[25px] lg:text-[40px] transition-all duration-300 group-hover:text-primary group-hover:-translate-y-1' />
                            <h3 className='text-[12px] sm:text-[14px] lg:text-[16px] font-[600] mt-2 lg:mt-3'>
                                30 Days Returns
                            </h3>
                            <p className='text-[10px] sm:text-[11px] lg:text-[12px] font-[500] text-gray-700'>
                                For an Exchange Product
                            </p>
                        </div>

                        <div className='flex items-center justify-center flex-col group text-center'>
                            <BsWalletFill className='text-[25px] lg:text-[40px] transition-all duration-300 group-hover:text-primary group-hover:-translate-y-1' />
                            <h3 className='text-[12px] sm:text-[14px] lg:text-[16px] font-[600] mt-2 lg:mt-3'>
                                Secured Payment
                            </h3>
                            <p className='text-[10px] sm:text-[11px] lg:text-[12px] font-[500] text-gray-700'>
                                Payment Cards Accepted
                            </p>
                        </div>

                        <div className='flex items-center justify-center flex-col group text-center'>
                            <LiaGiftSolid className='text-[25px] lg:text-[40px] transition-all duration-300 group-hover:text-primary group-hover:-translate-y-1' />
                            <h3 className='text-[12px] sm:text-[14px] lg:text-[16px] font-[600] mt-2 lg:mt-3'>
                                Special Gifts
                            </h3>
                            <p className='text-[10px] sm:text-[11px] lg:text-[12px] font-[500] text-gray-700'>
                                Our First Product Order
                            </p>
                        </div>

                        <div className='flex items-center justify-center flex-col group text-center col-span-2 sm:col-span-1'>
                            <BiSupport className='text-[25px] lg:text-[40px] transition-all duration-300 group-hover:text-primary group-hover:-translate-y-1' />
                            <h3 className='text-[12px] sm:text-[14px] lg:text-[16px] font-[600] mt-2 lg:mt-3'>
                                Support 24/7
                            </h3>
                            <p className='text-[10px] sm:text-[11px] lg:text-[12px] font-[500] text-gray-700'>
                                Contact us Anytime
                            </p>
                        </div>

                    </div>

                    <hr />


                    <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[20%_35%_45%] gap-8 lg:gap-0 py-8 px-3'>
                        <div className='flex flex-col gap-4 lg:border-r lg:border-[rgba(0,0,0,0.1)] lg:pr-5'>
                            <h3 className='text-[18px] lg:text-[20px] font-[600] text-gray-600'>
                                Contact Us
                            </h3>

                            <p className='text-[14px] font-normal'>
                                BroBazar - Mega Super Store
                                <br />
                                507-Union Trade Center France
                            </p>

                            <Link href="mailto:someone@example.com"
                                className='text-gray-700 font-[600] text-[14px] lg:text-[15px] hover:text-primary break-all'>
                                someone@example.com
                            </Link>

                            <span className='text-[18px] lg:text-[20px] font-bold text-primary'>
                                (+91) 1234567890
                            </span>

                            <div className='flex items-center gap-3'>
                                <IoChatboxOutline className='text-[35px] lg:text-[40px] text-primary' />
                                <span className='text-[14px] lg:text-[16px] font-[600] text-gray-700'>
                                    Online Chat
                                    <br />
                                    Get Expert Help
                                </span>
                            </div>
                        </div>

                        <div className='grid grid-cols-2 gap-5 lg:px-8'>

                            <div>
                                <h3 className='text-[18px] lg:text-[20px] font-[600] text-gray-600'>
                                    Products
                                </h3>

                                <ul className='mt-5 space-y-3'>
                                    {['Prices drop', 'New products', 'Best sales', 'Contact us', 'Sitemap', 'Stores'].map((item, index) => (
                                        <li key={index} className='list-none'>
                                            <Link href="/" className='text-[13px] lg:text-[15px] font-[500] text-gray-600 hover:text-primary'>
                                                {item}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div>
                                <h3 className='text-[18px] lg:text-[20px] font-[600] text-gray-600'>
                                    Our Company
                                </h3>

                                <ul className='mt-5 space-y-3'>
                                    {['Delivery', 'Legal Notice', 'Terms and conditions of use', 'About us', 'Secure payment', 'Login'].map((item, index) => (
                                        <li key={index} className='list-none'>
                                            <Link href="/" className='text-[13px] lg:text-[15px] font-[500] text-gray-600 hover:text-primary'>
                                                {item}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                        </div>

                        <div className='lg:pl-8 sm:col-span-2 lg:col-span-1'>

                            <h3 className='text-[18px] lg:text-[20px] font-[600] text-gray-600'>
                                Subscribe to newsletter
                            </h3>

                            <p className='text-[14px] mt-3 text-gray-600'>
                                Subscribe to our latest newsletter to get news about special discount
                            </p>

                            <form className='flex flex-col gap-4 w-full mt-5'>

                                <input
                                    type="email"
                                    className='w-full h-[42px] bg-white border border-[rgba(0,0,0,0.1)] outline-none rounded-lg px-4 text-[14px]'
                                    placeholder='Your email address'
                                />

                                <div className='w-full'>
                                    <Button className="btn-g">
                                        Subscribe
                                    </Button>
                                </div>

                            </form>

                        </div>

                    </div>


                </div>
                <hr />
                <div className='bottomStrip py-3'>
                    <div className="container flex lg:flex-row flex-col items-center justify-between gap-4">
                        <div className='social flex item-center gap-4'>
                            <Link href={"/"} className='flex items-center justify-center bg-white rounded-full border border-[rgba(0,0,0,0.1)] w-[40px] h-[40px] hover:bg-primary hover:text-white group transition'>
                                <FaFacebook size={20} className='text-gray-600 group-hover:text-white' />
                            </Link>

                            <Link href={"/"} className='flex items-center justify-center bg-white rounded-full border border-[rgba(0,0,0,0.1)] w-[40px] h-[40px] hover:bg-primary hover:text-white group transition'>
                                <AiOutlineYoutube size={20} className='text-gray-600 group-hover:text-white' />
                            </Link>

                            <Link href={"/"} className='flex items-center justify-center bg-white rounded-full border border-[rgba(0,0,0,0.1)] w-[40px] h-[40px] hover:bg-primary hover:text-white group transition'>
                                <FaPinterestP size={20} className='text-gray-600 group-hover:text-white' />
                            </Link>

                            <Link href={"/"} className='flex items-center justify-center bg-white rounded-full border border-[rgba(0,0,0,0.1)] w-[40px] h-[40px] hover:bg-primary hover:text-white group transition'>
                                <FaInstagram size={20} className='text-gray-600 group-hover:text-white' />
                            </Link>

                        </div>

                        <p className='text-center'>&copy; Ecommerce Template</p>

                        <div className='flex items-center gap-1'>
                            <img src='/carte_bleue.png' alt='image' />
                            <img src='/visa.png' alt='image' />
                            <img src='/master_card.png' alt='image' />
                            <img src='/american_express.png' alt='image' />
                            <img src='/paypal.png' alt='image' />
                        </div>
                    </div>
                </div>


            </footer>

            <Drawer open={context?.isopenAddressBox ?? false} onClose={context?.isOpenAddresspanel} anchor='right'>

                <form className='md:w-[450px] w-[300px] p-5'>
                    <h3 className='text-[18px] font-[500] text-gray-700'>
                        Add Delivery Address
                    </h3>

                    <div className='flex flex-col gap-2 mt-4'>
                        <div className='form-group w-full'>
                            <TextField
                                label="Address Line 1"
                                variant="outlined"
                                className='w-full'
                                size='small'
                            />
                        </div>

                        <div className='form-group w-full'>
                            <TextField
                                label="City"
                                variant="outlined"
                                className='w-full'
                                size='small'
                            />
                        </div>

                        <div className='form-group w-full'>
                            <TextField
                                label="State"
                                variant="outlined"
                                className='w-full'
                                size='small'
                            />
                        </div>

                        <div className='form-group w-full'>
                            <TextField
                                label="Pincode"
                                variant="outlined"
                                className='w-full'
                                size='small'
                            />
                        </div>

                        <div className='form-group w-full'>
                            <TextField
                                label="Country"
                                variant="outlined"
                                className='w-full'
                                size='small'
                            />
                        </div>

                        <div className='form-group w-full relative z-10'>
                            <PhoneInput
                                defaultCountry='in'
                                value={phone}
                                onChange={(phone) => setPhone(phone)}
                            />
                        </div>

                        <div className='form-group w-full'>
                            <TextField
                                label="Landmark"
                                type='text'
                                variant="outlined"
                                className='w-full'
                                size='small'
                            />
                        </div>

                        <div className='form-group w-full'>
                            <FormControl>
                                <FormLabel>Address Type</FormLabel>
                                <RadioGroup
                                    row
                                    defaultValue="Home"
                                    name="radio-buttons-group"
                                >
                                    <FormControlLabel value="Home" control={<Radio />} label="Home" />
                                    <FormControlLabel value="Office" control={<Radio />} label="Office" />
                                </RadioGroup>
                            </FormControl>
                        </div>

                        <div className='form-group w-full pt-3'>
                            <Button className='btn-g w-full'>SAVE</Button>
                        </div>
                    </div>
                </form>
            </Drawer>

        </>
    )
}
