import mongoose from "mongoose";

export const connectDB = async () => {
    try {
        await mongoose.connect('mongodb://127.0.0.1:27017/food-app');
        console.log("DB Connected");
    }
    catch (error) {
        console.log("DB Connection failed:", error);
        throw error;
    }
}