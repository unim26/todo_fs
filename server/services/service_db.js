
import mongoose from "mongoose";


//connect to db
async function connectTodb(url){
    await mongoose.connect(url);
    console.log("Connected to db");
}

export default connectTodb;

