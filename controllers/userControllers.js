import Product from '../models/productModel.js';
import User from '../models/userModel.js';
import jwt from 'jsonwebtoken';
export const addToCart = async (req , res) => {
    try{
        const userEmail = req.user.email;
        const { productId } = req.body;
        if(!productId){
            return res.status(400).json({message: "Product ID is required"});
        }
        const user = await User.findOne({ email: userEmail });
        if(!user){
            return res.status(404).json({message: "User not found"});
        }  
        const product = await Product.findById(productId);
        if(!product){
            return res.status(404).json({message: "Product not found"});
        }
        user.cart.push(productId);
        await user.save();
        return res.status(200).json({message: "Product added to cart successfully", cart: user.cart});

    }
    catch(error){

    }
}
export const getAllProducts = async (req,res) =>{
    try{
        const products = await Product.find();
        res.status(200).json(products);
    }
    catch(error){
        res.status(500).json({ message: "Server Error" });
    }
}
export const cartProducts = async (req,res) => {
    try{
        const userEmail = req.user.email;
        const user = await User.findOne({ email: userEmail }).populate('cart');
        if(!user){
            return res.status(404).json({message: "User not found"});
        }
        return res.status(200).json({cart: user.cart});
    }
    catch(error){
        console.log(error.message)
        return res.status(500).json({message : "Server Error"});
    }
}
