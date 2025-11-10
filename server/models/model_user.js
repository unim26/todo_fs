import dotenv from "dotenv";
import mongoose from "mongoose";

dotenv.config()

//user schema
const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    imageUrl: {
        type: String,
        required: true
    },
}, { timestamps: true });


//model
const User = mongoose.model("User", userSchema);

//export
export default User;

