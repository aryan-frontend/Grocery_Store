"use client"
import { MyContext } from '@/context/ThemeProvider';
import { uploadImage } from '@/utils/api';
import { CircularProgress } from '@mui/material';
import React, { useContext, useState } from 'react'
import { FaRegImage } from 'react-icons/fa'

export const UploadBox = (props) => {
    const [previews, setPreviews] = useState([]);
    const [uploading, setUploading] = useState(false);

    const context = useContext(MyContext);
    let selectedImages = [];
    const onChangeFile = async (el, apiEndPoint) => {
        try {
            setPreviews([]);

            const files = el.target.files;
            setUploading(true);
            const formData = new FormData();

            for (var i = 0; i < files.length; i++) {
                if (
                    files[i] &&
                    (
                        files[i].type === "image/jpeg" ||
                        files[i].type === "image/jpg" ||
                        files[i].type === "image/png" ||
                        files[i].type === "image/webp" ||
                        files[i].type === "image/svg+xml"
                    )
                ) {

                    const file = files[i];

                    selectedImages.push(file);
                    formData.append(props?.name, file);

                } else {
                    context?.alertBox(
                        "error",
                        "Please select a valid JPG, PNG, or WEBP image file."
                    );

                    setUploading(false);
                    return false;
                }
            }

            uploadImage(apiEndPoint, formData).then((res) => {
                setUploading(false);
                console.log("Complete response:", res);
                console.log("Images:", res?.images);
                props.setPreviewsFun(res?.images)
            })

        } catch (error) {
            console.log(error);
        }
    };


    return (
        <div className='w-[150px] h-[120px] rounded-md bg-gray-100 p-5 border border-dashed border-[rgba(0,0,0,0.3)] flex items-center justify-center flex-col gap-2 relative'>
            {
                uploading === true ?
                <>
                <div className='flex flex-col justify-center items-center uploadBox'>
                    <CircularProgress /> 
                    <span>Uploading...</span>
                    </div></> :
                    <>
                        <FaRegImage size={40} className='text-gray-400' />
                        <span className='text-gray-600 text-[13px]'>Image Upload</span>
                        <input type='file'
                            accept='image/*'
                            name={props?.name}
                            className='absolute top-0 left-0 w-full h-full z-50 opacity-0'
                            onChange={(e) => {
                                onChangeFile(e, props?.url)
                            }}
                            multiple={
                                props?.multiple !== undefined
                                    ? props?.multiple
                                    : false
                            } 
                            
                            />
                    </>
            }

        </div>
    )
}
