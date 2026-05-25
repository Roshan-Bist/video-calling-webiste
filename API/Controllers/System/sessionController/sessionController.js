const {StatusCodes}=require("http-status-codes");
const verifyAdminSession=async (req,res)=>{
    if(req.session.admin) return res.status(StatusCodes.OK).json({sessionStatus:true,id:req.session.admin.id,role:"admin"});  
    else res.status(StatusCodes.NOT_FOUND).json({sessionStatus:false});
}

const verifyUserSession=async (req,res)=>{
 
}
const verifyOrganizerSession=async (req,res)=>{
    if(req.session.organizer) return res.status(StatusCodes.OK).json({sessionStatus:true,id:req.session.organizer.id,role:"organizer"});  
    else res.status(StatusCodes.NOT_FOUND).json({sessionStatus:false});
}
const destroySession=async (req,res)=>{
    const {target} = req.params;
    
    if(target === "organizer") delete req.session.organizer;
    if(target === "admin") delete req.session.admin;
    res.status(StatusCodes.OK).json({destroyStatus:true});
}

module.exports={verifyAdminSession,verifyUserSession,verifyOrganizerSession,destroySession};