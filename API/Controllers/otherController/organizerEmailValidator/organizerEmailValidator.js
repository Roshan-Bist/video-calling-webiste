const OrganizerModel=require("../../../Models/OrganizerModels/organisationModel");
const jwt=require("jsonwebtoken");

require("dotenv").config();

const organizerEmailValidator=async (req,res)=>{
    try{
        const {token}=req.params;
        const {email}=await jwt.verify(token,process.env.JWT_SECRET);
        await OrganizerModel.findOneAndUpdate({email:email},{verified:true},{new: true});
    }
    catch(err){
        console.log(err);
    }
    return res.redirect(`${process.env.SERVER_URL}/login`);
}

module.exports=organizerEmailValidator;