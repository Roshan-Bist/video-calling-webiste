const demoAdder=async (req,res)=>{
    const applicationDetailsModel=require("../../Models/ApplicationDetailsModel/applicationDetailsModel");
    const created=await applicationDetailsModel.create({...req.body});
    res.status(201).json({created:created});   
}
module.exports={demoAdder};