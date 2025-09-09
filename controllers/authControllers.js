import bcrypt from 'bcrypt';
import User from '../models/userModel.js'
import sendEmail from '../utils/sendEmail.js';
import { emailOptions } from '../utils/emailOptions.js';
import jwt from 'jsonwebtoken';

const salt = 10;

export const registerUser = async (req,res)=>{
    
    try {
        if(!req.body){
            return res.status(400).json({message : "Please provide all required fields"});
        }
        const {username,password,phone,email,conformPass} = req.body;
        if(!username || !password || !conformPass || !phone || !email){
            return res.status(400).json({message : "All fields are required"});
        }
        if(password !== conformPass){
            return res.status(400).json({message : "Password and Confirm Password do not match"});
        }
        const existingUser = await User.findOne({$or: [{username}, {email}]});
        if(existingUser){
            return res.status(400).json({message : "Username or Email already exists"});
        }
        const hashedPass = await bcrypt.hash(password, salt);
        const newUser = new User({username,password:hashedPass,phone,email});
        await newUser.save();
        return res.status(201).json({message : "User registered successfully Please login to verify your email"});
    }
    catch (error) {
        console.log(error.message)
        return res.status(500).json({message : "Server Error"});
    }
}

export const loginUser = async (req,res)=>{
    
    try {
        if(!req.body){
            return res.status(400).json({message : "Please provide all required fields"});
        }
        const {email,password} = req.body;
        if(!email || !password){
            res.status(400).json({message:"please enter email and password"})
        }
        console.log(email,password);
        const user = await User.findOne({email});
        if(!user){
            return res.status(400).json({message:"Email Doesn't Exists"})
        }
        const isMatch = await bcrypt.compare(password, user.password);
        if(!isMatch){
            return res.status(400).json({message:"Invalid Credentials"})
        }

        // send otp to email
        const otp = Math.floor(100000 + Math.random() * 900000); // Generate a 6-digit OTP
        const {subject, text} = emailOptions(otp);
        const to = email;
        const sendOtp = await sendEmail(to,subject,text);
        if(!sendOtp){
            return res.status(500).json({message:"Error sending OTP, please try again"})
        }
        const otpExpiry = new Date(Date.now() + 10 * 60 * 1000); // OTP valid for 10 minutes
        user.otp = otp;
        user.otpExpiry = otpExpiry;
        await user.save();
        const token = jwt.sign(
            { usernamename: user.username, email: user.email ,role: user.role},
            process.env.SECRET_KEY,
            { expiresIn: "1h" }
        );
        return res.status(200).json({message:"OTP sent to your email",token})

    }
    catch(error){
        console.log(error.message)
        return res.status(500).json({message : "Server Error"});
    }
}

export const verifyOtp = async (req,res) => {

    try{

        // delete all the expired otps
        await User.updateMany(
            { otpExpiry: { $lt: new Date() } },
            { $set: { otp: null, otpExpiry: null } }
        );

        if(!req.body){
            return res.status(400).json({message : "Please provide all required fields"});
        }
        const {email,otp} = req.body;
        if(!otp || !email){
            return res.status(400).json({message:"please enter otp"})
        }
        const user = await User.findOne({email});
        if(!user){
            return res.status(400).json({message:"Email Doesn't Exists"})
        }
        if(user.otp == null ){
            if(user.isVerified){
                return res.status(200).json({message:"Already Verified"})
            }
            else{
                return res.status(400).json({message:"Please login to get a new OTP"})
            }
        }
        
        const isoDate = user.otpExpiry.toISOString();
        const timestamp = new Date(isoDate).getTime();

        if(user.otp != otp || timestamp < Date.now()){
            return res.status(400).json({message:"Invalid or Expired OTP"})
        }
        user.isVerified = true;
        user.otp = null;
        user.otpExpiry = null;
        await user.save();
        return res.status(200).json({message:"User verified successfully"})


    }
    catch(error){
        console.log(error);
    }
}