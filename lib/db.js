import mongoose from "mongoose";

const MONGODB_URL= process.env.MONGODB_URI
const DBconnect = async() =>{
    try {
        const db = await mongoose.connect(MONGODB_URL)
        console.log("Connected to mongoDb",db)
    } catch (error) {
        console.error("Failed to connect db",error);
        throw error;
    }
}

export default DBconnect;