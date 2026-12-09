"use client"
import { UploadBox } from '@/components/UploadBox'
import { MyContext } from '@/context/ThemeProvider';
import { deleteImages } from '@/utils/api';
import { useRouter } from 'next/navigation';
import React, { useContext, useState } from 'react'
import { IoMdClose } from 'react-icons/io'

export default function AddSlide() {
  const [formFields, setFormFields] = useState({
    images: []
  });

  const [previews, setPreviews] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const context = useContext(MyContext);
  const router = useRouter();

  const setPreviewsFun = (previewsArr) => {
    const imgArr = previews;

    for (let i = 0; i < previewsArr.length; i++) {
      imgArr.push(previewsArr[i]);
    }

    setPreviews([]);

    setTimeout(() => {
      setPreviews(imgArr);
      console.log(imgArr);
      formFields.images = imgArr;
    }, 10);
  };

  const removeImg = (img, index) => {
    var imagesArr = [];
    imagesArr = previews;

    deleteImages(`/api/homeSlider/deleteImage?img=${img}`).then((res) => {
        imagesArr.splice(index, 1);
        setPreviews([]);

        setTimeout(() => {
            setPreviews(imagesArr);
            formFields.images = imagesArr;
        }, 10);
    });
};

  return (
    <section className='w-full py-3 px-5'>
      <h2 className='text-[18px] text-gray-700 font-[600]'>Add Slide</h2>

      <form className='mt-5 bg-white p-5 shadow-md rounded-md'>
        <div className='flex flex-col gap-1'>
          <h2 className='text-[16px] text-gray-700 font-[600]'>Media & Images</h2>

          <div className='flex items-center gap-4 mt-2'>
            {
              previews?.length !== 0 && previews?.map((img, index) => {
                return (
                  <div className='w-[150px] h-[120px] rounded-md bg-gray-100 border border-[rgba(0,0,0,0.3)] flex items-center justify-center flex-col gap-2 relative' key={index}>

                    <img
                      src={img}
                      className='w-full h-full object-cover' 
                    />

                    <span className='flex items-center justify-center bg-red-700 rounded-full w-6 h-6 absolute -top-[8px] -right-[8px] cursor-pointer'
                    onClick={()=>removeImg(img, index)}>
                      <IoMdClose size={20} className='text-white' />
                    </span>

                  </div>
                )
              })
            }



            <UploadBox multiple={false} name="images" url="/api/homeSlider/uploadImages" setPreviewsFun={setPreviewsFun} />

          </div>
        </div>
      </form>
    </section>
  )
}
