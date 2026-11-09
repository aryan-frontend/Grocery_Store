"use client"
import React, { useRef, useState } from 'react'
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import Image from 'next/image';
import InnerImageZoom from 'react-inner-image-zoom';
import "../app/zoomSlider.css"

export const Productzoom = () => {
    const [slideIndex, setSlideIndex] = useState(0);
    const zoomSliderBig = useRef();
    const zoomSliderSml = useRef();

    const goToSlide = (index) => {
        setSlideIndex(index);
    zoomSliderSml.current.swiper?.slideTo(index);
    zoomSliderBig.current.swiper?.slideTo(index);
    }
  return (
    <div className='imageWrapper w-[30%] '>
                <div className='isSliderWrapper border border-[rgba(0,0,0,0.1)] rounded-md overflow-hidden'>
                    <Swiper className="bigSlider" ref={zoomSliderBig}>
                        <SwiperSlide>
                            <div className='item'>
                                <InnerImageZoom zoomType="hover"
                                zoomScale={1}
                                src={"/productImg1.jpg"} />
                                {/* <img src={"/productImg1.jpg"} className='w-full' alt='product image' /> */}
                            </div>
                        </SwiperSlide>

                        <SwiperSlide>
                            <div className='item'>
                                <InnerImageZoom zoomType="hover"
                                zoomScale={1}
                                src={"/productImg2.jpg"} />
                                {/* <img src={"/productImg1.jpg"} className='w-full' alt='product image' /> */}
                            </div>
                        </SwiperSlide>

                        <SwiperSlide>
                            <div className='item'>
                                <InnerImageZoom zoomType="hover"
                                zoomScale={1}
                                src={"/productImg3.jpg"} />
                                {/* <img src={"/productImg1.jpg"} className='w-full' alt='product image' /> */}
                            </div>
                        </SwiperSlide>

                        <SwiperSlide>
                            <div className='item'>
                                <InnerImageZoom zoomType="hover"
                                zoomScale={1}
                                src={"/productImg4.jpg"} />
                                {/* <img src={"/productImg1.jpg"} className='w-full' alt='product image' /> */}
                            </div>
                        </SwiperSlide>
                    </Swiper>
                </div>

                <div className='smlSliderrapper pt-4'>
                    <Swiper className="smlSlider" ref={zoomSliderSml}
                        slidesPerView={5}
                        spaceBetween={10}>
                        <SwiperSlide>
                            <div className={`item border ${slideIndex===0 ? 'border-[rgba(0,0,0,0.4)]' : 'border-[rgba(0,0,0,0.1)]'} p-3 cursor-pointer rounded-md`} onClick={() => goToSlide(0)}>
                                <Image src={"/productImg1.jpg"} className='w-full' alt='product image' width={80} height={80} />
                            </div>
                        </SwiperSlide>

                        <SwiperSlide>
                            <div className={`item border ${slideIndex===1 ? 'border-[rgba(0,0,0,0.4)]' : 'border-[rgba(0,0,0,0.1)]'} p-3 cursor-pointer rounded-md`} onClick={() => goToSlide(1)}>
                                <Image src={"/productImg2.jpg"} className='w-full' alt='product image' width={80} height={80} />
                            </div>
                        </SwiperSlide>

                        <SwiperSlide>
                            <div className={`item border ${slideIndex===2 ? 'border-[rgba(0,0,0,0.4)]' : 'border-[rgba(0,0,0,0.1)]'} p-3 cursor-pointer rounded-md`} onClick={() => goToSlide(2)}>
                                <Image src={"/productImg3.jpg"} className='w-full' alt='product image' width={80} height={80} />
                            </div>
                        </SwiperSlide>

                        <SwiperSlide>
                            <div className={`item border ${slideIndex===3 ? 'border-[rgba(0,0,0,0.4)]' : 'border-[rgba(0,0,0,0.1)]'} p-3 cursor-pointer rounded-md`} onClick={() => goToSlide(3)}>
                                <Image src={"/productImg4.jpg"} className='w-full' alt='product image' width={80} height={80} />
                            </div>
                        </SwiperSlide>
                    </Swiper>
                </div>
            </div>
  )
}
