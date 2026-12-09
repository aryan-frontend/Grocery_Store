import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import helmet from "helmet";
import connectDb from "./config/connectDB.js";
import userRouter from "./routes/user.route.js";
import adminRouter from "./routes/admin.route.js";
import homeSliderRouter from "./routes/homeSlider.route.js";

dotenv.config()
const app = express();

const allowedOrigins = [
    "http://localhost:3000",
    "https://grocery-client-ten.vercel.app",
    "https://grocery-admin-wine.vercel.app/"
];

const corsOptions = {
    origin: function (origin, callback) {
        if (!origin || allowedOrigins.includes(origin)) {
            callback(null, true);
        } else {
            callback(new Error("Not allowed by CORS"));
        }
    },
    credentials: true
};

app.use(cors(corsOptions));
app.options("/{*path}", cors(corsOptions));
app.use(express.json());
app.use(cookieParser());

app.use(
  helmet({
    crossOriginResourcePolicy: false,
  })
);

app.get("/", (request, response) => {
  response.json({
    message: "Server is running " + process.env.PORT,
  });
});

app.use('/api/user', userRouter);
app.use('/api/admin', adminRouter);
app.use('/api/homeSlider', homeSliderRouter);


connectDb().then(() => {
  app.listen(process.env.PORT, () => {
    console.log("Server is running ", process.env.PORT);
  });
});