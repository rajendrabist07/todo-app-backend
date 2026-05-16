import mongoose from "mongoose";

const connectDB = async () => {
    try {

        console.log(process.env.MONGO_URI);

        const conn = await mongoose.connect(process.env.MONGO_URI);

        console.log(`MongoDB Connected: ${conn.connection.host}`);

    } catch (error) {

        console.log("Error connecting to MongoDB:", error);

        process.exit(1);
    }
};

export default connectDB;