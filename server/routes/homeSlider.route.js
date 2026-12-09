import { Router } from 'express';
import auth from '../middlewares/auth.js';
import upload from '../middlewares/multer.js';
import { removeImageFromCloudinary, uploadImages } from '../controllers/homeSlider.controller.js';

const homeSliderRouter = Router();

homeSliderRouter.post("/uploadImages", auth, upload.array('images'), uploadImages);
homeSliderRouter.delete("/deleteImage", auth,removeImageFromCloudinary
);
export default homeSliderRouter;
