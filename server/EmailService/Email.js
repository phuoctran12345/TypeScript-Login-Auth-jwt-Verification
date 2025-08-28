const nodemailer = require('nodemailer');
require('dotenv').config();

// Validate env first for clearer errors
const EMAIL_USER = process.env.EMAIL_USER || "de180577tranhongphuoc@gmail.com";
const EMAIL_PASS = process.env.EMAIL_PASS;

if (!EMAIL_USER || !EMAIL_PASS) {
    console.log('EMAIL_USER or EMAIL_PASS is missing. Please set server/.env correctly.');
}

// Explicit Gmail SMTP settings (more reliable than service: 'gmail')
const transporter = nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 465,
    secure: true,
    auth: {
        user: EMAIL_USER,
        pass: EMAIL_PASS
    }
})

// Verify SMTP connection on startup for clearer diagnostics
transporter.verify((error, success) => {
    if (error) {
        console.log('SMTP verify failed:', error);
    } else {
        console.log('SMTP server is ready to take our messages');
    }
});

const sendEmail = async (to, subject, body) => {
    
    let mailOptions = {
        to,
        from: EMAIL_USER, 
        subject,
        html: body,
    }

    await new Promise((resolve, reject) => {
        
        transporter.sendMail(mailOptions, (err, res) => {
            if (err){
                console.log('Error sending mail:', err);
                reject(err)  
            } else {
                console.log('Email sent:', res && res.response);
                resolve(res)
            }
        }) 
    })
}

module.exports = sendEmail
