//connect backend to database

import mongoose from "mongoose";

const connectDB = async () => {
    //this is used when we want to run a task asynchronously
    try{
        const connectionInstance = await mongoose.connect
        (`${process.env.MONGODB_URI}`)
        console.log(`\n MongoDB connected!
            ${connectionInstance.connection.host}`);

    } catch (error) {
        console.log("MongoDB connection failed", error)
        process.exit(1)
    }

}

export default connectDB;