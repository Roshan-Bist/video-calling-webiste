require("dotenv").config();

const {StatusCodes}=require("http-status-codes");

const UserModel=require("../../Models/UsersModels/userModel");
const jwt=require("jsonwebtoken");

const BadRequestError=require("../../Error_Handlers/badRequestError");
const AuthenticationError=require("../../Error_Handlers/authenticationError");

const emailValidator=async (req,res)=>{
    try{
        const {token}=req.params;
        const {email}=await jwt.verify(token,process.env.JWT_SECRET);
        await UserModel.findOneAndUpdate({email:email},{verified:true},{new: true});
    }
    catch(err){
        console.log(err);
    }
    return res.redirect(`${process.env.SERVER_URL}/login`);
}

const sessionChecker=async (req,res)=>{
    const email=req.session.email;
    const role=req.session.role;
    console.log(req.session);

    if(!email) res.status(200).json({allowBit:false,role:"user"});
    else res.status(200).json({allowBit:true,role:role});
}

module.exports={emailValidator,sessionChecker};