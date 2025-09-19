import mongoose from "mongoose";

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI || "mongodb://localhost:27017/next-js-crud");
    }
    catch (error) {
        console.log("Failed to Connect with DB", error);
    }
};

export default connectDB;
