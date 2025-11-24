import express from "express"
import dotenv from "dotenv"
import connectDB from "./database/db.js"
import userRoute from "./routes/user.route.js"
import blogRoute from "./routes/blog.route.js"
import commentRoute from "./routes/comment.route.js"
import cookieParser from 'cookie-parser';
import cors from 'cors'
import path from "path"

dotenv.config({ path: path.resolve(process.cwd(), 'backend', '.env') })
const app = express()
const PORT = process.env.PORT || 3000

// Default middleware
app.use(express.json());
app.use(cookieParser());
app.use(express.urlencoded({ extended: true }));

// Allow frontend origin (dev or production)
const CLIENT_URL = process.env.CLIENT_URL || 'http://localhost:5173'
app.use(cors({
    origin: CLIENT_URL,
    credentials: true,
}))

const _dirname = path.resolve()

// APIs
app.use("/api/v1/user", userRoute)
app.use("/api/v1/blog", blogRoute)
app.use("/api/v1/comment", commentRoute)

// Serve frontend in production only
if (process.env.NODE_ENV === 'production') {
    app.use(express.static(path.join(_dirname, "frontend", "dist")));
    app.get("*", (_, res) => {
        res.sendFile(path.join(_dirname, "frontend", "dist", "index.html"));
    });
}

// Start server and connect DB
app.listen(PORT, () => {
    console.log(`Server listening at port ${PORT}`);
    connectDB();
});
