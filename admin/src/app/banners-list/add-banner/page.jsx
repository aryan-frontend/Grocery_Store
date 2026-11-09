import { UploadBox } from '@/components/UploadBox'
import React from 'react'
import { IoMdClose } from 'react-icons/io'

export default function AddBanner() {
  return (
    <section className='w-full py-3 px-5'>
      <h2 className='text-[18px] text-gray-700 font-[600]'>Add Banner</h2>

      <form className='mt-5 bg-white p-5 shadow-md rounded-md'>
        <div className='flex flex-col gap-1'>
          <h2 className='text-[16px] text-gray-700 font-[600]'>Media & Images</h2>

          <div className='flex items-center gap-4 mt-2'>

            <div className='w-[150px] h-[120px] rounded-md bg-gray-100 border border-[rgba(0,0,0,0.3)] flex items-center justify-center flex-col gap-2 relative'>

              <img
                src="/productImg1.jpg"
                className='w-full h-full object-cover'
              />

              <span className='flex items-center justify-center bg-red-700 rounded-full w-6 h-6 absolute -top-[8px] -right-[8px] cursor-pointer'>
                <IoMdClose size={20} className='text-white' />
              </span>

            </div>

            <UploadBox />

          </div>
        </div>
      </form>
    </section>
  )
}
