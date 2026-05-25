require("dotenv").config();

const nodemailer=require("nodemailer");
const jwt=require("jsonwebtoken");
const bcrypt=require("bcryptjs");
const Mongoose = require("mongoose");

const UserSchema=new Mongoose.Schema({
    firstName:{
        type:String,
        required:[true,"First name is compulsary"],
        trim:true
    },
    middleName:{
        type:String,
        trim:true
    },
    lastName:{
        type:String,
        required:[true,"Last name is compulsary"],
        trim:true
    },
    email:{
        type:String,
        required:[true,"Email is compulsary"],
        match:[/^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/,"Your email doesnot match the format"],
        unique:true,    
    },
    verified:{
        type: Boolean, 
        required:[true,"It is necessary to mention if the user is verified or not"],
        default:false
    },
    password:{
        type:String,
        required:[true,"Password is compulsary"],
        match:[/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/,"Please provide a valid password"]
    },
    following:{
        type:[{
            organizer:Mongoose.Types.ObjectId,
            date:Date
        }]
    }
},{timestamps:true})

UserSchema.methods.sendMail=function(){
    
    
        const transporter = nodemailer.createTransport({
            host: "smtp.gmail.com",
            port: 587,
            auth: {
                user: process.env.APP_EMAIL,
                pass: process.env.APP_PASSWORD
            },
        });
    
        
        jwt.sign({email:this.email}, 
            process.env.JWT_SECRET,
            {expiresIn:'1d'},
            async (err,emailToken)=>{
                const url = `${process.env.SERVER_URL}/api/V1/organizer/confirmation/${emailToken}`;
                
                await transporter.sendMail({
                    from: '"Event Right " <eventRight@example.com>', 
                    to: this.email, 
                    subject: "Email Validation",
                    text: "Please click the login button to validate that the email is yours", 
                    html: `
                        <div>
                            <!---Logo--->
                            <h5> Click this button to login to Event book </h5>
                            <a href=${url}><button> Login </button></a>
                        </div>
                    `  
                })
            }
        )     
    }
    
    UserSchema.methods.isVerified=function(){
        return this.verified;
    }
    
    UserSchema.methods.verifyPassword=async function(candidatePassword){
        const match=await bcrypt.compare(candidatePassword,this.password);
        return match;
    } 

module.exports=Mongoose.model("User-model",UserSchema);