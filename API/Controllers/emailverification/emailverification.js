require("dotenv").config();
const {StatusCodes}=require("http-status-codes");

const nodemailer = require("nodemailer");
const jwt = require("jsonwebtoken");

const sendMail = async function (email){
    
    const transporter = nodemailer.createTransport({
        host: "smtp.gmail.com",
        port: 587,
        auth: {
            user: process.env.APP_EMAIL,
            pass: process.env.APP_PASSWORD
        },
    });

    
    jwt.sign({email:email},
        process.env.JWT_SECRET,
        {expiresIn:'1d'},
        async (err,emailToken)=>{
            console.log(emailToken);
            const url = `${process.env.SERVER_URL}/confirmation/${emailToken}`;
            
            await transporter.sendMail({
                from: process.env.APP_EMAIL, 
                to: email, 
                subject: "Email Validation",
                text: "Please click the login button to validate that the email is yours", 
                html: `
                    <div>
                        <!---Logo--->
                        <h5> Click this button to login to Event book </h5>
                        <a href=${url}><button> Verify Email </button></a>
                    </div>
                `  
            });
        }
    )     
}

module.exports = {sendMail};