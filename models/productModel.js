import db from 'mongoose';

const productSchema = db.Schema({
    name:{
        type: String,
        required: true
    },
    price:{
        type: Number,
        required: true
    },
    description:{
        type: String,
 
    },
    category:{
        type: String, 
        required: true
    }
});



const Product = db.model('Products',productSchema);
export default Product;