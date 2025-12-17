import user from "../models/user.model.js";
import jwt from "jsonwebtoken";
import { JWT_SECRET, JWT_EXPIRES_IN } from "../config/env.js";

export const register = async(req, res, next)=>{

    try{
        const {name, email, phone, isAdmin, street, apartment, zip, password} = req.body;
        
        //check if all fields are input
        if(!name || !email || !phone || !password){
            return res.status(400).json({message: "Required fields missing"})
        }
      
        //check if user already exist
        const existstingUser = await user.findOne({email})

        if (existstingUser){
            return res.status(400).json({message: "An account with this email already exists. Please sign in to continue."})
        }
         

        //creating new user
        const newUser = await user.create({
            name, 
            email,
            phone,
            isAdmin,
            street, 
            apartment,
            zip,
            password})
        
        //return a token

        const token = jwt.sign({
            userId: newUser._id,
            isAdmin: newUser.isAdmin,
        },
        JWT_SECRET,{
            expiresIn:JWT_EXPIRES_IN
        }
        )

        return res.status(201).json({success: true, 
        token,
        user:{
            id: newUser._id,
            name: newUser.name,
            email: newUser.email
        },
    })
    
    }catch(error){
        next(error);

    }

    }


    export const signIn = async(req, res) => {
        try{
            const { email, password} = req.body;

            //check if any of the data is missing

            if(!email || !password){
                return res.status(400).json({message: "All fields required"})
            }

            const checkUser = await user.findOne({email})

            if(!checkUser){
                return res.status(400).json({message: "User not found"})
            }

            const isMatch = await checkUser.comparePassword(password);

            if(!isMatch){
                return res.status(400).json({message: "Invalid credentials"})
            }

            const token = jwt.sign(
            {
                userId: checkUser._id,
                isAdmin: checkUser.isAdmin,
            },
            JWT_SECRET,
            { expiresIn: JWT_EXPIRES_IN }
        );

        return res.status(200).json({success: true,
            token: token,
            data:{
                id:checkUser.id,
                name:checkUser.name,
                email:checkUser.email
            }
        })


        }catch(error){
            return res.status(400).send({message: "something went wrong", error:error.message})
        }
    }