import cors from "cors";
import miscRoutes from "./routes/miscellaneous.routes.js";
import dotenv from "dotenv";
dotenv.config();

import app from "./app.js";
const PORT = process.env.PORT;
import {v2 as cloudinary} from 'cloudinary';
//import Razorpay from "razorpay"; 
         
// cloudinary configuration
cloudinary.config({ 
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY, 
  api_secret: process.env.CLOUDINARY_API_SECRET 
});

// razorpay  
//export const razorpay = new Razorpay({
  //key_id: process.env.RAZORPAY_KEY_ID,
  //key_secret: process.env.RAZORPAY_SECRET
//})
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE"],
  })
);
app.use("/api/v1", miscRoutes);
app.listen(PORT, () => {
    console.log(`server started at http://localhost:${PORT}`);
})