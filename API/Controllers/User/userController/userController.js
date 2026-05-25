const {StatusCodes}=require("http-status-codes");

const BadRequestError=require("../../../Error_Handlers/badRequestError");
const AuthenticationError=require("../../../Error_Handlers/authenticationError");
const UserModel=require("../../../Models/UsersModels/userModel");
const bcrypt=require("bcryptjs");

const getUsers=async (req,res)=>{
    const queryObject={};
    const {searchPattern,searchField}=req.query;

    if (searchPattern && searchField) {
        const regexPattern = new RegExp(searchPattern, 'i'); // 'i' for case-insensitive search
        queryObject[searchField] = {
            $regex: regexPattern,
        };
    }
    const limit = 10;
    const page = parseInt(req.query.page) || 1;
    const skipBy = (page - 1) * limit;

    const initialQuery = UserModel.find(queryObject);
    if (limit) initialQuery.skip(skipBy).limit(limit);
    const users = await initialQuery;

    res.status(StatusCodes.OK).json({users:users});
}

const getUserNumber=async (req,res)=>{
    const userNumber = await UserModel.countDocuments({});
    res.status(StatusCodes.OK).json({ number: userNumber });
}

const getIndvUser=async (req,res)=>{
    const {id}=req.params;
    const user=await UserModel.findOne({_id:id});
    if(!user) res.status(StatusCodes.NOT_FOUND).json({message: "User not found"});
    else res.status(StatusCodes.OK).json({user:user});
}

const registerUser=async (req,res)=>{
    const {firstName,lastName,password,email}=req.body;
    
    if(!firstName) throw new BadRequestError("First name is not present");
    if(!lastName) throw new BadRequestError("Last name is not present");
    if(!email) throw new BadRequestError("Email is not present");
    if(!password) throw new BadRequestError("Password is not present");
    
    //Password hashing
    const salt=await bcrypt.genSalt(10);
    const hashedPassword=await bcrypt.hash(password,salt);

    req.body.password=hashedPassword;

    const createdUser=await UserModel.create({...req.body});

    createdUser.sendMail();
    //response
    res.status(StatusCodes.CREATED).json({message:"User registered succesfully",userInfo:createdUser});
}

const loginUser=async (req,res)=>{
    const {email,password}=req.body;

    if(!email) throw new BadRequestError("The email does not exist");
    if(!password) throw new BadRequestError("The password does not exist");

    const userInfo=await UserModel.findOne({email:email});
    if(!userInfo) throw new BadRequestError("Could not find your account. Are you sure you have entered the correct email");

    const match=await userInfo.verifyPassword(password); 

    if(!match) throw new BadRequestError("Your password doesnot match");

    if(userInfo.isVerified) {
        req.session.email=userInfo.email; 
        req.session.role=userInfo.role;
        res.status(StatusCodes.OK).json({message: "User sucesfully logged in"});
        res.redirect('/user/dashboard')
    }
    else throw new AuthenticationError("Your email is not verified, please verify it first to login");
}
const updateUser=async (req,res)=>{
    const {id}=req.params;
    const user=UserModel.findOneAndUpdate({ _id: id }, ...req.body , { new: true, runValidators: true });
    if(!user) res.status(StatusCodes.NOT_FOUND).json({message: "The user of the id does not exist"});
    else res.status(StatusCodes.OK).json({user:user}); 
}

const deleteUser=async (req,res)=>{
    const {id}=req.params;
    const deletedUser=UserModel.findOneAndDelete({_id:id});
    if(!deletedUser) res.status(StatusCodes.NOT_FOUND).json({message:"The user of id doesnot exist"});
    else res.status(StatusCodes.OK).json({deletedUser:deletedUser});
}

module.exports={registerUser,loginUser,getUsers,getIndvUser,updateUser,deleteUser,getUserNumber};