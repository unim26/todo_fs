import dotenv from "dotenv";
import mongoose from "mongoose";

dotenv.config()

//todo schema
const todoSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    isCompleted:{
        type: Boolean,
        default: false
    },
    userId:{
        type: mongoose.Types.ObjectId,
        ref: "User",
        required: true
    }
}, { timestamps: true });


//model
const Todo = mongoose.model("Todo", todoSchema);

//export
export default Todo;

