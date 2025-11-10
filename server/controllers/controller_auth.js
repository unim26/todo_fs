import express from "express";
import dotenv from "dotenv";
import generateToken from "../services/service_token";
import verifyToken from "../services/service_token";
import userModel from "../models/model_user";


//method to signin with google
async function signInWithGoogle(req,res) {
    try {
        //extract data from body
        const {name,email,imageUrl} = req.body;

        //find user with that email
        const user = await userModel.findOne({email: email});

        //payload
        const userPayload = {
            name: name,
            email: email,
            imageUrl: imageUrl
        }

        //check if user exit
        if(user) {
            //generate token
            const token = generateToken(userPayload);
            //user exist
            res.status(200).json({status: 200, message: "User already exist",token, data: user});
        }

        else{
            //create new user
            const newUser = await userModel.create({
                name: name,
                email: email,
                imageUrl: imageUrl
            
            });

            //generate token
            const token = generateToken(userPayload);
            //user exist
            res.status(200).json({status: 200, message: "User created",token, data: newUser});

        }


        
    } catch (error) {
        console.log("ERROR: " + error);
        res.status(400).json({status: 400, message: error});        
    }
    
}

export default signInWithGoogle;