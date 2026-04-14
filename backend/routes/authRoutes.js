const express = require("express");
const router = express.Router();
const User = require("../models/User");

router.post("/register",async(req,res)=>{

const user = new User(req.body);
await user.save();

res.json({message:"User Registered"});
});

router.post("/login",async(req,res)=>{

const user = await User.findOne({email:req.body.email});

if(!user){
return res.status(400).json({message:"User not found"});
}

res.json({message:"Login success",token:"12345"});
});

module.exports = router;