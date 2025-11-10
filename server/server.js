 import express from "express";
 import dotenv from "dotenv";


//
dotenv.config();


 //create an app
 const app = express();
 const port = process.env.PORT || 5000;



 //middlwares
 app.use(express.json());


 //routes
 app.get('/',(req,res)=>{
    res.send("Hello from server")
 });

 //listen for req
 app.listen(port,'0.0.0.0',()=>{
    console.log(`Server is running on port ${port}`);
 })
