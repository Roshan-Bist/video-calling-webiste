const {StatusCodes}=require("http-status-codes");

const BadRequestError=require("../../../Error_Handlers/badRequestError");
const AuthenticationError=require("../../../Error_Handlers/authenticationError");
const AdminModel=require("../../../Models/AdminModels/adminModel");
const bcrypt=require("bcryptjs");

const registerAdmin=async (req,res)=>{
    const {firstName,lastName,password,email}=req.body;
    
    const profile = req.files[1];
    
    req.body.profilePhoto = profile.path;
    
    if(!firstName) throw new BadRequestError("First name is not present");
    if(!lastName) throw new BadRequestError("Last name is not present");
    if(!email) throw new BadRequestError("Email is not present");
    if(!password) throw new BadRequestError("Password is not present");

    //Password hashing
    const salt=await bcrypt.genSalt(10);
    const hashedPassword=await bcrypt.hash(password,salt);

    req.body.password=hashedPassword;
 
    const createdAdmin=await AdminModel.create({...req.body});

    if(createdAdmin) res.status(StatusCodes.CREATED).json({message:"New admin registered succesfully",adminInfo:createdAdmin});
}

const getIndvAdmin = async (req, res) => {
    console.log("admin...")
    const { id } = req.params;
    const indvAdmin = await AdminModel.findOne({ _id: id });
    if (!indvAdmin) res.status(StatusCodes.NOT_FOUND).json({ message: "The id provided is invalid" });
    else res.status(StatusCodes.OK).json({ indvAdmin: indvAdmin });
}
const loginAdmin=async (req,res)=>{

    const {email,password}=req.body;

    if(!email) throw new BadRequestError("The email does not exist");
    if(!password) throw new BadRequestError("The password does not exist");

    const adminInfo = await AdminModel.findOne({email:email});
    if(!adminInfo) throw new BadRequestError("Could not find your account. Are you sure you have entered the correct email");

    //const match = await adminInfo.verifyPassword(password); 

    //if(!match) throw new BadRequestError("Your password doesnot match");
    
    req.session.admin={
        id:adminInfo._id
    }
    //How about we store a token in sessions while we keep it

    res.status(StatusCodes.OK).json({loginStatus:true});  
    
}
const updateAdminDetails = async (req, res) => {
    const {name} = req.body;
    
    const {id}=req.params;

    const queryObject = {};
    
    if (name) {
        const nameArray = name.split(" ");
        if (nameArray.length <= 1 && nameArray.length > 3) throw new BadRequestError("Invalid name entry");
        else {
            queryObject.firstName = nameArray[0];
            if (nameArray.length === 2) queryObject.lastName = nameArray[1];
            else {
                queryObject.middleName = nameArray[1];
                queryObject.lastName = nameArray[2];
            }
        }
    }

    const updatedAdminprofile = await AdminModel.findOneAndUpdate({ _id: id }, queryObject, { new: true, runValidators: true });
    
    if(updatedAdminprofile) res.status(StatusCodes.OK).json({ message: "Admin information succesfully update", updatedAdmin: updatedAdminprofile });
    else res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({message:"Update operation failed"});
}
const updateAdminImages = async (req, res) => {
    const { id } = req.params;
    const { imageType }=req.query;

    if(!imageType) throw new BadRequestError("Profile type is not present");
    
    const admin = await AdminModel.findOne({ _id: id });

    if (!admin) throw new BadRequestError("The admin of the provided id doesnot exist");
    const fs = require("fs");
    const queryObject={};

    if(imageType === "profilePic") queryObject.filePath=admin.profilePhoto;
    else throw new BadRequestError("Invalid query entered");

    fs.unlink(queryObject.filePath, async (err) => {
        if (err) {
            return res.status(StatusCodes.NOT_FOUND).json({message: "File not found"});
        } else {
            const newImagePath=req.file.path;
            if(imageType === "profilePic") admin.profilePhoto=newImagePath;
            await admin.save();
            return res.status(StatusCodes.OK).json({message:"File deleted succesfully"});
        }
    });
}
module.exports={registerAdmin,loginAdmin,updateAdminDetails,updateAdminImages,getIndvAdmin};