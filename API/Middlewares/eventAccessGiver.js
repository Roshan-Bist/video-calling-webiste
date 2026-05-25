const BadRequestError=require("../Error_Handlers/badRequestError");

const eventAccessGiver=async (req,res,next)=>{
    const session=req.session;
    if(session.role==="organizer" || session.role==="admin") next();
    else throw new BadRequestError("Only organizers and admins are allowed for the operation you are requesting");
}
module.exports=eventAccessGiver;