import express from "express"
import cors from "cors"
import { connectDB } from "./config/db.js";
import foodRouter from "./routes/foodRoute.js";

//app config 
const app = express();
const port = 4000;

//db connection
await connectDB();

//api end points
app.use("/api/food",foodRouter)
app.use("/images",express.static('uploads'))

//middleware
app.use(express.json());
app.use(cors());

//routes
app.get("/",(req,res)=>{
    res.send("API is working");
})

//listen
app.listen(port,()=>{
    console.log(`server started at http://localhost:${port}`);
})