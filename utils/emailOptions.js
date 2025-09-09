import dotenv from 'dotenv';
dotenv.config();
export const emailOptions = (otp) => {
    return {
        subject: 'Your OTP Code',
        text: `Your OTP code is ${otp}`
    };
}