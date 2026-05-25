require("dotenv").config();

const Mongoose = require("mongoose");
const bcrypt=require("bcryptjs");

const AdminSchema=new Mongoose.Schema({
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
    profilePhoto:{
        type:String,
        required:[true, "Profile photo cannot be left empty"],
        trim:true
    },
    email:{
        type:String,
        required:[true,"Email is compulsary"],
        match:[/^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/,"Your email doesnot match the format"],
        unique:true,    
    },
    password:{
        type:String,
        required:[true,"Password is compulsary"],
        match:[/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/,"Please provide a valid password"]
    },
    role:{
        type:String,
        default:"Admin",
        enum:["Admin"],
        required:[true , "Role must be present"]
    }
},{timestamps:true})

AdminSchema.methods.verifyPassword=async function(candidatePassword){
    const match=await bcrypt.compare(candidatePassword,this.password);
    return match;
} 


module.exports=Mongoose.model("Admin-model",AdminSchema); 