"use client"
import { MyContext } from '@/context/ThemeProvider'
import { Button, Radio } from '@mui/material'
import Image from 'next/image'
import Link from 'next/link'
import React, { useContext } from 'react'
import { FiPlus } from 'react-icons/fi'

export default function Checkout() {

  const context = useContext(MyContext);
  return (
    <section className="bg-gray-100 py-8">
      <div className="container">
        <div className='flex lg:flex-row flex-col m-auto gap-10'>
          <div className="col1 bg-white rounded-md shadow-md lg:w-[70%] w-full">
            <div className="flex items-center justify-between p-5 border-b-[1px] border-[rgba(0,0,0,0.1)]">
              <h2 className="text-[18px] font-[500] text-gray-800">
                Select Delivery Address
              </h2>

              <Button className="!text-primary !border !border-primary !capitalize !font-[600] !px-4" onClick={() => context.setIsopenAddressBox(true)}>
                <FiPlus size={20} />
                Add New Address
              </Button>
            </div>

            <div className="addressSec w-full flex flex-col gap-3 p-5">
              <label
                className="address border border-[rgba(0,0,0,0.1)] p-4 rounded-md bg-[#f4f4f4] flex gap-5"
              >
                <Radio />

                <div className="info flex flex-col gap-1 pt-2 w-[70%]">
                  <span className="text-gray-600 text-[14px]">Home</span>
                  <span className="text-gray-800 text-[15px]"> RINKU VERMA</span>
                  <p className="text-gray-700 text-[15px]">
                    H No 222 Street No 6 Adarsh Mohalla Delhi India Delhi near govt school
                  </p>
                  <span className="text-gray-800 text-[15px]">
                    +919873798202
                  </span>
                </div>

                <div className="btn flex justify-end w-[20%]">
                  <div className="ml-auto">
                    <Button
                      variant="text"
                      className="!text-primary !capitalize !font-[600] !px-5"
                    >
                      EDIT
                    </Button>
                  </div>
                </div>
              </label>

              <label
                className="address border border-[rgba(0,0,0,0.1)] p-4 rounded-md bg-[#f4f4f4] flex gap-5"
              >
                <Radio />

                <div className="info flex flex-col gap-1 pt-2 w-[70%]">
                  <span className="text-gray-600 text-[14px]">Home</span>
                  <span className="text-gray-800 text-[15px]"> RINKU VERMA</span>
                  <p className="text-gray-700 text-[15px]">
                    H No 222 Street No 6 Adarsh Mohalla Delhi India Delhi near govt school
                  </p>
                  <span className="text-gray-800 text-[15px]">
                    +919873798202
                  </span>
                </div>

                <div className="btn flex justify-end w-[20%]">
                  <div className="ml-auto">
                    <Button
                      variant="text"
                      className="!text-primary !capitalize !font-[600] !px-5"
                    >
                      EDIT
                    </Button>
                  </div>
                </div>
              </label>
            </div>

          </div>


          <div className="col1 lg:w-[30%] w-full">
            <div className="bg-white rounded-md shadow-md w-full">
              <div className="p-5 border-b-[1px] border-[rgba(0,0,0,0.1)]">
                <h2 className="text-[18px] text-gray-700 font-[500]">
                  Your Order
                </h2>
              </div>

              <div className="flex items-center justify-between border-b-[1px] border-[rgba(0,0,0,0.1)] py-3 px-5">
                <span className="text-[15px] font-[500] text-gray-700">
                  Product
                </span>

                <span className="text-[15px] font-[500] text-gray-700">
                  Subtotal
                </span>
              </div>

              <div className="flex flex-col gap-3 py-4 pt-1 max-h-[300px] overflow-y-scroll scroll">
                <div className="productRow flex items-center gap-2 py-2 px-3">
                  <div className='image'>
                    <Image
                      src={"/productImg1.jpg"}
                      alt="image"
                      width={64}
                      height={64}
                    />
                  </div>

                  <div className="info">
                    <h4 className="text-[14px] font-[500] text-gray-600">
                      Fortune Sunlite Refi..
                    </h4>

                    <span className="text-[14px] font-[500] text-gray-600">
                      Qty : 1
                    </span>
                  </div>
                  <span className="text-[14px] font-[600] text-gray-600 ml-auto">
                    $99
                  </span>
                </div>

                <div className="productRow flex items-center gap-2 py-2 px-3">
                  <div className='image'>
                    <Image
                      src={"/productImg1.jpg"}
                      alt="image"
                      width={64}
                      height={64}
                    />
                  </div>

                  <div className="info">
                    <h4 className="text-[14px] font-[500] text-gray-600">
                      Fortune Sunlite Refi..
                    </h4>

                    <span className="text-[14px] font-[500] text-gray-600">
                      Qty : 1
                    </span>
                  </div>
                  <span className="text-[14px] font-[600] text-gray-600 ml-auto">
                    $99
                  </span>
                </div>

                <div className="productRow flex items-center gap-2 py-2 px-3">
                  <div className='image'>
                    <Image
                      src={"/productImg1.jpg"}
                      alt="image"
                      width={64}
                      height={64}
                    />
                  </div>

                  <div className="info">
                    <h4 className="text-[14px] font-[500] text-gray-600">
                      Fortune Sunlite Refi..
                    </h4>

                    <span className="text-[14px] font-[500] text-gray-600">
                      Qty : 1
                    </span>
                  </div>
                  <span className="text-[14px] font-[600] text-gray-600 ml-auto">
                    $99
                  </span>
                </div>

                <div className="productRow flex items-center gap-2 py-2 px-3">
                  <div className='image'>
                    <Image
                      src={"/productImg1.jpg"}
                      alt="image"
                      width={64}
                      height={64}
                    />
                  </div>

                  <div className="info">
                    <h4 className="text-[14px] font-[500] text-gray-600">
                      Fortune Sunlite Refi..
                    </h4>

                    <span className="text-[14px] font-[500] text-gray-600">
                      Qty : 1
                    </span>
                  </div>
                  <span className="text-[14px] font-[600] text-gray-600 ml-auto">
                    $99
                  </span>
                </div>

                <div className="productRow flex items-center gap-2 py-2 px-3">
                  <div className='image'>
                    <Image
                      src={"/productImg1.jpg"}
                      alt="image"
                      width={64}
                      height={64}
                    />
                  </div>

                  <div className="info">
                    <h4 className="text-[14px] font-[500] text-gray-600">
                      Fortune Sunlite Refi..
                    </h4>

                    <span className="text-[14px] font-[500] text-gray-600">
                      Qty : 1
                    </span>
                  </div>
                  <span className="text-[14px] font-[600] text-gray-600 ml-auto">
                    $99
                  </span>
                </div>

                <div className="productRow flex items-center gap-2 py-2 px-3">
                  <div className='image'>
                    <Image
                      src={"/productImg1.jpg"}
                      alt="image"
                      width={64}
                      height={64}
                    />
                  </div>

                  <div className="info">
                    <h4 className="text-[14px] font-[500] text-gray-600">
                      Fortune Sunlite Refi..
                    </h4>

                    <span className="text-[14px] font-[500] text-gray-600">
                      Qty : 1
                    </span>
                  </div>
                  <span className="text-[14px] font-[600] text-gray-600 ml-auto">
                    $99
                  </span>
                </div>

                <div className="productRow flex items-center gap-2 py-2 px-3">
                  <div className='image'>
                    <Image
                      src={"/productImg1.jpg"}
                      alt="image"
                      width={64}
                      height={64}
                    />
                  </div>

                  <div className="info">
                    <h4 className="text-[14px] font-[500] text-gray-600">
                      Fortune Sunlite Refi..
                    </h4>

                    <span className="text-[14px] font-[500] text-gray-600">
                      Qty : 1
                    </span>
                  </div>
                  <span className="text-[14px] font-[600] text-gray-600 ml-auto">
                    $99
                  </span>
                </div>


              </div>

              <div className='px-5 flex w-full pb-5 pt-5'>
                  <Button className='w-full btn-g'>CheckOut</Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
