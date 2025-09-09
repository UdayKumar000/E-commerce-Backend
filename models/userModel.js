import db from 'mongoose';

const userSchema = db.Schema({
    username: {
        type: String,
        required: true,
        unique: true
    },
    password:{
        type: String,
        required: true
    },
    phone:{
        type: String,
        required: true
    },
    email:{
        type: String,
        required: true,
        unique: true
    },
    otp:{
        type: String,
    },
    otpExpiry:{
        type: Date,
    },
    cart: [{ type: db.Schema.Types.ObjectId, ref: 'Products' }],
    isVerified: { 
        type: Boolean,
         default: false
        },
    role:{
        type: String,
        enum: ['user', 'admin'],
        default: 'user'
    }

});



const User = db.model('User',userSchema);
export default User;