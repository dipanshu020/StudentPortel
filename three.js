// 2:- URL Shortner service
// 3:-Authemnticatin system (Student portel)
// implement authentication using express, mongo, jwt and bcyrpt
// post / resgisteruser   register a new user with a hased password
// post /login  Authenticate user and return a jwt token
// get /profile protected route to return user profile data
// post/logout invalidate jwt (optional can be handkled on client side)

const express = require('express');
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const app=express();
app.use(express.json());

// MongoDb connected
mongoose.connect('Write your mongo URI here')   
.then(()=>{console.log("MongoDB connected");})
.err(()=>{console.log(`MongoDb not connected : ${err}`)})

// User Schema
const userSchema=new mongoose.Schema({
      email:String,
      password:String
});

const User=mongoose.model('User', userSchema);

// Step1: Register User
app.post('registerUser', async(req,res)=>{
      const {email, password}=req.body;
      const hased=await bcrypt.hash(password, 10);
      const user=new User({email, password:hashed});
      await user.save();
      res.json({message:"User registered Successfully"});
})

// Step2:Login user
app.post("/login",async(req,res)=>{
      const {email, password}=req.body;
      const user=await User.findOne({email});
      if(!user){
            return res.json({message:"Wrong Email"})
      }
      const check=await bcrypt.compare(password, user.password);
      if(!check){
            return res.json({message:"Wrong Password"});
      }
      if(check===password && user===email){
            return res.json({message:"Login Successfull"});
      }
})

// Step3: Get the profile
app.get("/profile", async(req,res)=>{
      const {email, password}=req.body;
      const check=await bcrypt.compare(password, user.password);
      if(email===user.email && password===check){
            return res.json({message:`Email:${email}, password:${check}`});
      }
})

// Step4: Logout
app.post("/logout", async (req,res)=>{
      res.send({message:"User Logout Successfully"});
})

app.listen(3000,()=>{
      console.log(`Server is running on port https://localhost:3000`);
})