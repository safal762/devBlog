import express, { json, urlencoded } from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import { limit } from "./constants.js";

const app = express();

app.use(
  cors({
   origin: [
      "http://localhost:5173",
      process.env.CORS_URL
    ],
    credentials: true, // allows the now browser can send elegible cookies with cors
  }),
);

app.use(
  urlencoded({
    limit: limit,
    extended: true, // It uses the qs library, which supports nested objects and arrays. which is generally not done
  }),
);

app.use(json({ limit: limit }));

app.use(express.static("public")) // makes the file inside the public folder accessable with the url

app.use(cookieParser());

// routes

import { userRouter } from "./routes/user.routes.js";
import { otpRouter } from "./routes/otp.routes.js";
import { postRouter } from "./routes/post.routes.js";
import { categoryRouter } from "./routes/catogery.routes.js";
import { likeRouter } from "./routes/likes.routes.js";
import { commentRouter } from "./routes/comments.routes.js";

app.use("/api/v1/user",userRouter)
app.use("/api/v1/otp",otpRouter)
app.use("/api/v1/post",postRouter)
app.use("/api/v1/catogery",categoryRouter)
app.use("/api/v1/like",likeRouter)
app.use("/api/v1/comments",commentRouter)
export { app };
