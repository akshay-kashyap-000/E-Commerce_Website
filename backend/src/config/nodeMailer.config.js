import dotenv from 'dotenv'
dotenv.config({ quiet: true })

import nodemailer from 'nodemailer';

// const mailTransport = nodemailer.createTransport({
//     host:process.env.NODEMAILER_HOST,
//     port:process.env.NODEMAILER_PORT,
//     service:"gmail",
//     secure:process.env.NODEMAILER_SECURE,
//     auth:{
//         user:process.env.NODEMAILER_EMAIL,
//         pass:process.env.NODEMAILER_PASSWORD,
//     }
// })

// export default mailTransport;


export const verifyEmail = (token, email) => {
    const mailTransporter = nodemailer.createTransport(
        {
            service: 'gmail',
            auth: {
                user: process.env.NODEMAILER_EMAIL,
                pass: process.env.NODEMAILER_PASSWORD
            }
        }
    );

    let mailConfiguration = {
        from: process.env.NODEMAILER_EMAIL,
        to: email,
        subject: 'Email verification',
        text: `Hi! There, you have recently visited our website and entered your email. Please follow the given link to verify your email http://localhost:5173/verify/${token} Thanks`
    };

    mailTransporter
    .sendMail(mailConfiguration,
        function (err, data) {
            if (err) {
                console.log('Error Occurs');
                throw Error(err)
            } else {
                console.log('Email sent successfully');
                console.log(data)
            }
        });
}

export const sendOTPMail = async(otp, email) => {
    const mailTransporter = nodemailer.createTransport(
        {
            service: 'gmail',
            auth: {
                user: process.env.NODEMAILER_EMAIL,
                pass: process.env.NODEMAILER_PASSWORD
            }
        }
    );

    let mailConfiguration = {
        from: process.env.NODEMAILER_EMAIL,
        to: email,
        subject: 'Password reset OTP',
        html:`<p>Your OTP for password reset is: <b>${otp}</b></p>`
    };

    mailTransporter
    .sendMail(mailConfiguration,
        function (err, data) {
            if (err) {
                console.log('Error Occurs');
                throw Error(err)
            } else {
                console.log('OTP sent successfully');
                console.log(data)
            }
        });
}






