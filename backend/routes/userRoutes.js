import User from "../models/user.js"
import express from "express"
const router=express.Router()

router.post("/signup",async(req,res)=>{
    try{
       const{username,email,password}=req.body;
       const newUser= new User({username,email,password});
       await newUser.save();
       res.status(201).json({newUser,message:"User created successfully! ✅"});
    }catch(err){
        console.error(err);
        if (err.code === 11000) {
            return res.status(400).json({ message: "Email or Username already used!" });
        }
          res.status(500).json({message:"Server error: Signup nahi ho paya."});
    }
})

router.post("/login",async(req,res)=>{
    try{
      const{username,password}=req.body;
      const user=await User.findOne({username:username})

     if(!user){
      return res.status(404).json({message:"user not found signup first!"});
     }
     if(user.password!==password){
     return res.status(401).json({message:"wrong password"});
  }
    res.status(200).json({
        message:"Login Successful! ✅",
        user:{
            userId:user._id
        },
    });
}catch(err){
     res.status(500).json({Error:err});
}
})


export default router