import express from 'express';
import cors from 'cors';
import { connectDB } from './config/db.js';
import medRouter from './routes/medRoute.js';
import userRouter from './routes/userRoute.js';
import  'dotenv/config';

//app config
const app = express();
const port = 4000;

//middlewares
app.use(cors()); // CORS global

// JSON and URL-encoded parsers for non-file-upload routes
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Database connection
connectDB();

// Routes
app.use("/api/med", medRouter);
app.use("/images",express.static("uploads")); // Serve static files from uploads directory
app.use("/api/user",userRouter)

// Root route
app.get("/", (req, res) => {
    res.send("API working");
});

//listen-

app.listen(port, () => {
    console.log(`Server started on http://localhost:${port}`);
});
