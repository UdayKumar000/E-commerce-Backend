import nodemailer from 'nodemailer';
import env from 'dotenv';
env.config();
const sendEmail = async (to,subject,text) => {
    try {
        const transporter = nodemailer.createTransport({
            host : "smtp.gmail.com",
            port : 587,
            secure : false,
            auth : {
                user : process.env.EMAIL_USER,
                pass : process.env.EMAIL_PASS
            }

        })



        const info = await transporter.sendMail({
            from : process.env.EMAIL_USER,
            to,
            subject,
            text
        })
        console.log("Message sent");

        return info;

    }
    catch (error) {
        console.log(error);
    }
}
export default sendEmail;