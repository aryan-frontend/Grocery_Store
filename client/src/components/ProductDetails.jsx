"use client"
import React, { useState } from 'react'
import { Productzoom } from './Productzoom'
import Rating from '@mui/material/Rating';
import { QtyBox } from './QtyBox';
import { Button } from '@mui/material';
import { IoCartOutline } from 'react-icons/io5';
import Tooltip from '@mui/material/Tooltip';
import TextField from '@mui/material/TextField';
import { FaRegHeart } from 'react-icons/fa';

export const ProductDetails = () => {
    const [isActiveTab, setIsActiveTab] = useState(0);
    const [value, setValue] = useState(2);
    return (
        <>
            <div className='flex lg:flex-row flex-col gap-10 items-center'>
                <Productzoom />

                <div className='content w-full'>
                    <h1 className='text-[30px] font-bold text-gray-800 '>Lay's American Style Cream & Onion potato Chips 82 g</h1>

                    <div className='flex items-center gap-4 my-3'>
                        <p className='text-[18px] text-gray-600 font-[400] flex items-center gap-3  '>Brand: <span className='font-[500] '>Lay's</span></p>

                        <Rating name="read-only" value={4} readOnly />
                        <span className='text-[18px] font-[400] cursor-pointer text-primary hover:text-secondary'>Review (0)</span>
                    </div>

                    <div className='flex items-center gap-5 my-4'>
                        <div className='flex items-center justify-between gap-4'>
                            <span className='text-[#CB0000] text-[25px] font-bold '>
                                $25.99
                            </span>
                            <span className='text-[#A4A4A4] text-[25px] font-bold line-through'>
                                $38.10
                            </span>
                        </div>

                        <p className='text-[18px] text-gray-600 flex items-center gap-3 '>Available In Stock:
                            <span className='text-primary font-bold'>
                                74,853 Items
                            </span>
                        </p>

                    </div>

                    <p className='text-[16px] font-light text-gray-600 leading-8 pr-40'>
                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorum, eius. Assumenda nulla aliquid distinctio cumque reprehenderit animi ratione deserunt earum! Possimus velit, ad dignissimos magnam numquam quas corrupti laudantium. Magnam dolores officia, ex veniam culpa repudiandae quis quo delectus maxime at tempora esse a quidem, non deleniti, ea odit animi perspiciatis similique distinctio dolor earum? Eos eligendi dolores molestias neque iste incidunt inventore, sapiente accusantium mollitia corrupti dignissimos similique illum error tenetur ex officiis praesentium, molestiae consequatur quae quasi fuga corporis nesciunt iure. Exercitationem enim nemo a amet atque voluptates veritatis magni, tempore saepe delectus, placeat itaque quam blanditiis eaque. Lorem ipsum dolor sit amet consectetur adipisicing elit. Accusantium, doloremque placeat et nemo debitis iure? Omnis amet quos at reiciendis?
                    </p>
                    <div className='flex items-center gap-4 mt-8'>
                        <QtyBox />

                        <Button className='btn-g !px-8 !h-[45px] gap-1'>
                            <IoCartOutline size={25} />
                            Add to cart
                        </Button>

                        <Tooltip title="Add to Wishlist" placement='top'>
                            <Button className='!w-[45px] !min-w-[45px] !h-[45px] !rounded-full !border !border[rgba(0,0,0,0.2)] !text-gray-700 '>
                                <FaRegHeart size={20} className='text-gray-600' />
                            </Button>
                        </Tooltip>
                    </div>



                </div>
            </div>

            <div className='flex items-center gap-8 mt-8 mb-6'>
                <span className={`text-[18px] font-[500] cursor-pointer flex pb-1 border-b-2 ${isActiveTab === 0 ? 'border-primary text-primary' : 'text-gray-800 border-transparent'}`}
                    onClick={() => setIsActiveTab(0)}>
                    Discription
                </span>

                <span className={`text-[18px] font-[500] cursor-pointer flex pb-1 border-b-2 ${isActiveTab === 1 ? 'border-primary text-primary' : 'text-gray-800 border-transparent'}`}
                    onClick={() => setIsActiveTab(1)}>
                    Reviews
                </span>

            </div>

            {
                isActiveTab === 0 && <p className='text-[16px] font-light text-gray-600 leading-8 pr-40 w-[80%] '  >
                    Lorem ipsum dolor sit amet consectetur, adipisicing elit. Excepturi ducimus soluta sit ratione obcaecati beatae dignissimos et facilis eaque? Aut voluptatibus dolorum sapiente nesciunt maiores! Officia, itaque? Minus fugiat ducimus ut nulla magni voluptatem debitis? Error ad illum nulla officia, tempore voluptate iste facere debitis, minus libero perspiciatis quam minima aspernatur maiores! Aliquid, eligendi quia. Eligendi nam blanditiis quas repellat? Iste temporibus ut natus similique perspiciatis adipisci voluptatibus quo amet doloribus explicabo, veniam illum distinctio dolores magni labore.
                    <br /><br />Officia ipsam, dicta quae libero, tempora cumque architecto itaque quibusdam, fugit totam expedita vero! Quaerat praesentium maxime aperiam nisi aliquam, recusandae est?
                </p>
            }

            {
                isActiveTab === 1 &&
                <div className='reviewSection w-[70%]'>
                    <h2 className='text-[18px] font-[500] text-gray-700 mb-8 '>
                        Customer questions & answers
                    </h2>

                    <div className='scroll max-h-[300px] overflow-y-scroll flex flex-col gap-5'>
                        <div className='flex gap-4'>
                            <div className='imgWrapper'>
                                <div className='flex items-center justify-center w-[60px] w-[60px] h-[60px] rounded-full overflow-hidden  '>
                                    <img src={"/profilePhote1.png"} alt='profile image' className='w-full h-full object-cover' />
                                </div>

                            </div>

                            <div className='info flex flex-col gap-1 pr-10'>
                                <h3 className='text-[15px] font-[500] text-gray-700 '>
                                    MD MERAJ
                                </h3>
                                <span className='text-[14px] font-[400] text-gray-700 '>25-8-18</span>
                                <p className='text-[16px] font-light text-gray-600 leading-7 '  >
                                    Lorem ipsum dolor sit amet consectetur, adipisicing elit. Excepturi ducimus soluta sit ratione obcaecati beatae dignissimos et facilis eaque? Aut voluptatibus dolorum sapiente nesciunt maiores! Officia, itaque? Minus fugiat ducimus ut nulla magni voluptatem debitis? Error ad illum nulla officia, tempore voluptate iste facere debitis, minus libero perspiciatis quam minima aspernatur maiores! Aliquid, eligendi quia. Eligendi nam blanditiis quas repellat? Iste temporibus ut natus similique perspiciatis adipisci voluptatibus quo amet doloribus explicabo, veniam illum distinctio dolores magni labore.
                                </p>
                            </div>

                            <div className='w-[30%] flex justify-end'>
                                <Rating name="read-only" value={4} readOnly size='small' />
                            </div>



                        </div>

                        <div className='flex gap-4'>
                            <div className='imgWrapper'>
                                <div className='flex items-center justify-center w-[60px] w-[60px] h-[60px] rounded-full overflow-hidden  '>
                                    <img src={"/profilePhote1.png"} alt='profile image' className='w-full h-full object-cover' />
                                </div>

                            </div>

                            <div className='info flex flex-col gap-1 pr-10'>
                                <h3 className='text-[15px] font-[500] text-gray-700 '>
                                    MD MERAJ
                                </h3>
                                <span className='text-[14px] font-[400] text-gray-700 '>25-8-18</span>
                                <p className='text-[16px] font-light text-gray-600 leading-7 '  >
                                    Lorem ipsum dolor sit amet consectetur, adipisicing elit. Excepturi ducimus soluta sit ratione obcaecati beatae dignissimos et facilis eaque? Aut voluptatibus dolorum sapiente nesciunt maiores! Officia, itaque? Minus fugiat ducimus ut nulla magni voluptatem debitis? Error ad illum nulla officia, tempore voluptate iste facere debitis, minus libero perspiciatis quam minima aspernatur maiores! Aliquid, eligendi quia. Eligendi nam blanditiis quas repellat? Iste temporibus ut natus similique perspiciatis adipisci voluptatibus quo amet doloribus explicabo, veniam illum distinctio dolores magni labore.
                                </p>
                            </div>

                            <div className='w-[30%] flex justify-end'>
                                <Rating name="read-only" value={4} readOnly size='small' />
                            </div>



                        </div>

                        <div className='flex gap-4'>
                            <div className='imgWrapper'>
                                <div className='flex items-center justify-center w-[60px] w-[60px] h-[60px] rounded-full overflow-hidden  '>
                                    <img src={"/profilePhote1.png"} alt='profile image' className='w-full h-full object-cover' />
                                </div>

                            </div>

                            <div className='info flex flex-col gap-1 pr-10'>
                                <h3 className='text-[15px] font-[500] text-gray-700 '>
                                    MD MERAJ
                                </h3>
                                <span className='text-[14px] font-[400] text-gray-700 '>25-8-18</span>
                                <p className='text-[16px] font-light text-gray-600 leading-7 '  >
                                    Lorem ipsum dolor sit amet consectetur, adipisicing elit. Excepturi ducimus soluta sit ratione obcaecati beatae dignissimos et facilis eaque? Aut voluptatibus dolorum sapiente nesciunt maiores! Officia, itaque? Minus fugiat ducimus ut nulla magni voluptatem debitis? Error ad illum nulla officia, tempore voluptate iste facere debitis, minus libero perspiciatis quam minima aspernatur maiores! Aliquid, eligendi quia. Eligendi nam blanditiis quas repellat? Iste temporibus ut natus similique perspiciatis adipisci voluptatibus quo amet doloribus explicabo, veniam illum distinctio dolores magni labore.
                                </p>
                            </div>

                            <div className='w-[30%] flex justify-end'>
                                <Rating name="read-only" value={4} readOnly size='small' />
                            </div>



                        </div>

                        <div className='flex gap-4'>
                            <div className='imgWrapper'>
                                <div className='flex items-center justify-center w-[60px] w-[60px] h-[60px] rounded-full overflow-hidden  '>
                                    <img src={"/profilePhote1.png"} alt='profile image' className='w-full h-full object-cover' />
                                </div>

                            </div>

                            <div className='info flex flex-col gap-1 pr-10'>
                                <h3 className='text-[15px] font-[500] text-gray-700 '>
                                    MD MERAJ
                                </h3>
                                <span className='text-[14px] font-[400] text-gray-700 '>25-8-18</span>
                                <p className='text-[16px] font-light text-gray-600 leading-7 '  >
                                    Lorem ipsum dolor sit amet consectetur, adipisicing elit. Excepturi ducimus soluta sit ratione obcaecati beatae dignissimos et facilis eaque? Aut voluptatibus dolorum sapiente nesciunt maiores! Officia, itaque? Minus fugiat ducimus ut nulla magni voluptatem debitis? Error ad illum nulla officia, tempore voluptate iste facere debitis, minus libero perspiciatis quam minima aspernatur maiores! Aliquid, eligendi quia. Eligendi nam blanditiis quas repellat? Iste temporibus ut natus similique perspiciatis adipisci voluptatibus quo amet doloribus explicabo, veniam illum distinctio dolores magni labore.
                                </p>
                            </div>

                            <div className='w-[30%] flex justify-end'>
                                <Rating name="read-only" value={4} readOnly size='small' />
                            </div>



                        </div>
                    </div>

                    <div className='reviewsForm w-[70%] mt-8'>
                        <h2 className='text-[18px] font-[500] text-gray-700 mb-3'> Add a review</h2>

                        <form className='flex flex-col gap-5'>
                            <TextField id="reviewInput"
                                label="write a review"
                                variant='outlined'
                                multiline
                                rows={5}
                                className='w-full' />

                            <Rating name='simple-controlled'
                                defaultValue={value}
                                onChange={(event, newValue) => {
                                    setValue(newValue);
                                }} />

                            <div className='btnWrapper mb-5'>
                                <Button className='btn-g !px-5 !py-2'>Submit Review</Button>
                            </div>
                        </form>
                    </div>


                </div>
            }

        </>
    )
}
