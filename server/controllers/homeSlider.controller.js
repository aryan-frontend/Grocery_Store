import HomeSliderModel from "../models/homeSlider.model.js";
import { v2 as cloudinary } from "cloudinary";
import fs from "fs";

cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CONFIG_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_CONFIG_API_KEY,
    api_secret: process.env.CLOUDINARY_CONFIG_API_SECRET,
    secure: true
});

// image upload

var imagesArr = [];

export async function uploadImages(request, response) {
    try {
        imagesArr = [];

        const images = request.files;

        const options = {
            use_filename: true,
            unique_filename: false,
            overwrite: false
        };

        for (let i = 0; i < images.length; i++) {
            const img = await cloudinary.uploader.upload(
                images[i].path,
                options,
                function (error, result) {
                    imagesArr.push(result.secure_url);
                    fs.unlinkSync(`uploads/${request.files[i].filename}`);
                }
            )
        }

        return response.status(200).json({
            images: imagesArr,
            success: true,
            error: false
        })

    } catch (error) {
        console.error("Cloudinary Upload Error:", error);

        return response.status(500).json({
            message: error.message || "Image upload failed",
            success: false,
            error: true
        })
    }
}


export async function removeImageFromCloudinary(request, response) {
    const imgUrl = request.query.img;

    const urlArr = imgUrl.split("/");
    const image = urlArr[urlArr.length - 1];

    const imageName = image.split(".")[0];

    if (imageName) {
        const res = await cloudinary.uploader.destroy(imageName);

        if (res) {
            response.status(200).send(res);
        }
    }
}

