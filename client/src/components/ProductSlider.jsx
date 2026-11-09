"use client"
import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import { Navigation } from 'swiper/modules';
import { ProductItem } from './ProductItem';

export const ProductSlider = () => {
  return (
    <div className='productSlider'>
        <Swiper
        slidesPerView={2}
        spaceBetween={5}
        navigation={true}
        modules={[Navigation]}
        breakpoints={{
          320: {
            slidesPerView: 2,
            spaceBetween: 5,
          },
          480: {
            slidesPerView: 3,
            spaceBetween: 5,
          },
          768: {
            slidesPerView: 4,
            spaceBetween: 10,
          },
          1024: {
            slidesPerView: 5,
            spaceBetween: 10,
          },
          1280: {
            slidesPerView: 6,
            spaceBetween: 10,
          },
        }}
        className="mySwiper"
      >
        <SwiperSlide className='py-3 px-2'>
            <ProductItem/>
        </SwiperSlide>

        <SwiperSlide className='py-3 px-2'>
            <ProductItem/>
        </SwiperSlide>

        <SwiperSlide className='py-3 px-2'>
            <ProductItem/>
        </SwiperSlide>

        <SwiperSlide className='py-3 px-2'>
            <ProductItem/>
        </SwiperSlide>

        <SwiperSlide className='py-3 px-2'>
            <ProductItem/>
        </SwiperSlide>

        <SwiperSlide className='py-3 px-2'>
            <ProductItem/>
        </SwiperSlide>

        <SwiperSlide className='py-3 px-2'>
            <ProductItem/>
        </SwiperSlide>

        <SwiperSlide className='py-3 px-2'>
            <ProductItem/>
        </SwiperSlide>

        <SwiperSlide className='py-3 px-2'>
            <ProductItem/>
        </SwiperSlide>

        <SwiperSlide className='py-3 px-2'>
            <ProductItem/>
        </SwiperSlide>

        <SwiperSlide className='py-3 px-2'>
            <ProductItem/>
        </SwiperSlide>
      </Swiper>
    </div>
  )
}
