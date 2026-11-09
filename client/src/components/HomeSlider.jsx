"use client"
import React, { useRef, useState } from 'react';
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
// import required modules
import { Autoplay, Navigation } from 'swiper/modules';
import Image from "next/image";

export const HomeSlider = () => {
    return (
        <div className="homeSlider">

            <div className="container">

                <Swiper autoplay={{
                    delay: 2500,
                    disableOnInteraction: false,
                }} navigation={true} modules={[Navigation, Autoplay]} className="mySwiper">
                    <SwiperSlide>
                        <div className="item">
                            <Image src={"/slide1.png"} alt="slide1" width={1344} height={514} className="w-full" />
                        </div>
                    </SwiperSlide>

                    <SwiperSlide>
                        <div className="item">
                            <Image src={"/slide1.png"} alt="slide1" width={1344} height={514} className="w-full" />
                        </div>
                    </SwiperSlide>

                    <SwiperSlide>
                        <div className="item">
                            <Image src={"/slide1.png"} alt="slide1" width={1344} height={514} className="w-full" />
                        </div>
                    </SwiperSlide>

                    <SwiperSlide>
                        <div className="item">
                            <Image src={"/slide1.png"} alt="slide1" width={1344} height={514} className="w-full" />
                        </div>
                    </SwiperSlide>

                    <SwiperSlide>
                        <div className="item">
                            <Image src={"/slide1.png"} alt="slide1" width={1344} height={514} className="w-full" />
                        </div>
                    </SwiperSlide>

                </Swiper>


            </div>

        </div>
    )
}
