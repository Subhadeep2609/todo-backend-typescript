import mongoose from "mongoose";
import dotenv from "dotenv"
dotenv.config()

const url = process.env.URL ;
export const dbConnect =  async() : Promise<void> =>{
    try{
        await mongoose.connect(url as string);
        console.log(`MongoDB connected`)
    }catch(error){
        console.log(`MongoDB not connected`,error)
    }
}
