const applicationDetailsModel=require("../../Models/ApplicationDetailsModel/applicationDetailsModel");
const {StatusCodes}=require("http-status-codes");

const editApplicationDetails=async (req,res)=>{
    
    const updatedDetails=await applicationDetailsModel.findOneAndUpdate({},{...req.body},{new:true, runValidators:true});

    if(!updatedDetails) res.status(StatusCodes.NOT_FOUND).json({message:"Updated details not found"});
    res.status(StatusCodes.OK).json({applicationDetails:updatedDetails});
}

const getApplicationDetails=async (req,res)=>{
    const applicationDetails=await applicationDetailsModel.findOne({});
    if(!applicationDetails) res.status(StatusCodes.NOT_FOUND).json({message: "application details not established yet"});
    res.status(StatusCodes.OK).json({applicationDetails:applicationDetails});
}

module.exports={editApplicationDetails,getApplicationDetails};