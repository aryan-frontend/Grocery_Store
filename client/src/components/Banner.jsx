"use client"
import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import { Navigation } from 'swiper/modules';
import Link from 'next/link';

export const Banner = () => {
    return (
        <section className='py-5 bg-white pt-0'>
            <div className='container'>
                <Swiper
                    slidesPerView={3}
                    spaceBetween={25}
                    navigation={true}
                    modules={[Navigation]}
                    className="mySwiper"
                >
                    <SwiperSlide className='group'>
                        <Link href={"/"} className='item rounded-md overflow-hidden'>
                            <img src={"/Banner1.png"} alt="banner" className='w-full transition  group-hover:scale-105 rounded-md' />
                        </Link>
                    </SwiperSlide>

                    <SwiperSlide className='group'>
                        <Link href={"/"} className='item rounded-md overflow-hidden'>
                            <img src={"/Banner2.png"} alt="banner" className='w-full transition  group-hover:scale-105
                             rounded-md' />
                        </Link>
                    </SwiperSlide>

                    <SwiperSlide className='group'>
                        <Link href={"/"} className='item rounded-md overflow-hidden'>
                            <img src={"/Banner3.png"} alt="banner" className='w-full transition group-hover:scale-105 rounded-md' />
                        </Link>
                    </SwiperSlide>
                </Swiper>
            </div>
        </section>
    )
}
