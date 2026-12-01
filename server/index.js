import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import helmet from "helmet";
import connectDb from "./config/connectDB.js";
import userRouter from "./routes/user.route.js";

dotenv.config()
const app = express();

const corsOptions = {
    origin: "https://grocery-client-ten.vercel.app",
    credentials: true,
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

connectDb().then(() => {
  app.listen(process.env.PORT, () => {
    console.log("Server is running ", process.env.PORT);
  });
});