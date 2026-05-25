const roleModel=require("../../../Models/roleModel/roleModel");
const {StatusCodes}=require("http-status-codes"); 
const BadRequestError=require("../../../Error_Handlers/badRequestError");

const getAllRoles=async (req,res)=>{
    const {searchPattern, searchField}=req.query;
    const queryObject = {};

    if (searchPattern && searchField) {
        const regexPattern = new RegExp(searchPattern, 'i'); // 'i' for case-insensitive search
        queryObject[searchField] = {
            $regex: regexPattern,
        };
    }

    const allRoles=await roleModel.find(queryObject);
    res.status(StatusCodes.OK).json({allRoles:allRoles});  
}

const getIndvRole=async (req,res)=>{
    const {id}=req.params;
    console.log(id);
    const indvRole=await roleModel.findOne({_id:id});

    if(!indvRole) res.status(StatusCodes.NOT_FOUND).json({message:"The provided id doesnot exist"});
    else res.status(StatusCodes.OK).json({indvRole:indvRole});
}

const createRole=async (req,res)=>{
    const {name , role}=req.body;

    if(!name) throw new BadRequestError("Name does not exist");
    if(!role) throw new BadRequestError("Roles does not exist");

    const createdRoles=await roleModel.create({...req.body});
    res.status(StatusCodes.OK).json({createdRoles:createdRoles});
}

const addRole=async (req,res)=>{
    const {id}=req.params;
    const {roles}=req.body;

    const toBeAddedDoc=await roleModel.findOne({_id:id});
    
    if(!toBeAddedDoc) throw new BadRequestError("The id provided doesnot exist");

    toBeAddedDoc.role.push(...roles); 
    await toBeAddedDoc.save();

    res.status(StatusCodes.OK).json({toBeAddedDoc:toBeAddedDoc});
}

const removeRole=async (req,res)=>{
    const {id}=req.params;     
    const {roles}=req.body;

    const roleSet=new Set(roles);

    const toBeRemovedDoc=await roleModel.findOne({_id:id});

    if(!toBeRemovedDoc) throw new BadRequestError("The id provided doesnot exist");

    toBeRemovedDoc.role=toBeRemovedDoc.role.filter(item=>!roleSet.has(item));
    await toBeRemovedDoc.save();

    res.status(StatusCodes.OK).json({toBeRemovedDoc:toBeRemovedDoc})
}

module.exports={getAllRoles,getIndvRole,addRole,removeRole,createRole};