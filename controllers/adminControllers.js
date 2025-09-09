import Product from '../models/productModel.js';
export const addProduct = async (req,res)=>{
    try{
        if(!req.body){
            return res.status(400).json({message: "Product data is required"});
        }
        const { name, price, description, category } = req.body;
        if(!name || !price || !description || !category){
            return res.status(400).json({message: "All product fields are required"});
        }
        const newProduct = new Product({ name, price, description, category });
        await newProduct.save();
        return res.status(201).json({ message: "Product added successfully", product: newProduct });
    }
    catch(error){
        console.log(error.message);
        return res.status(500).json({message: "Server Error"})
    }
}