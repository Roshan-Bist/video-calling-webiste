const Notification = require("../../../Models/SystemModels/NotificationModel/notificationMemberModel");
const io = require('socket.io');
const Organizers = require('../../../Models/OrganizerModels/organisationModel')
const users = require('../../../Models/UsersModels/userModel')
const BadRequestError=require("../../../Error_Handlers/badRequestError");
const NotificationMemberModel=require("../../../Models/SystemModels/NotificationModel/notificationMemberModel");
const { StatusCodes } = require("http-status-codes");

const createNotificationMember = async(req, res, next) => {
  const {sender_id,reciever_id}=req.body;
  
  if(!sender_id) throw new BadRequestError("Sender id is not present");
  if(!reciever_id) throw new BadRequestError("Reciever id is not present");

  const newNotification=new NotificationMemberModel({
    members:[sender_id,reciever_id]
  })

  try{
    const result=await newNotification.save();
    return res.status(StatusCodes.OK).json({message:"Notification created", result:result})
  }
  catch(err){
   return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json(err);
  }
};

const allnotificationMembers = async (req, res) => {
  try {
    const allnotifications = await Notification.find({}).sort({ createdAt: -1 });
    return res.status(200).json({ message: 'all the notification', allNotifications: allnotifications })
  } catch (error) {
    return res.status(400).json({ error: error });
  }
}

//Notification of a single user
const indvNotificationMember = async (req,res)=>{
  const {id}=req.params;

  try{
    const indvNotification=await NotificationMemberModel.find({
      members:{$in:[id]}
    });
    res.status(StatusCodes.OK).json(indvNotification);
  }
  catch(err){
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).json(err);
  }
}

//Notification between two entities
const twoEntityNotificationMember=async (req,res)=>{
  const {senderId,recieverId}=req.params;

  if(!senderId) throw new BadRequestError("Sender ID is not present");
  if (!recieverId) throw new BadRequestError("Reciever ID is not present");

  try{
    const notification=await NotificationMemberModel.find({
      members:{$all:[senderId,recieverId]}
    })

    res.status(StatusCodes.OK).json({notification:notification});
  }
  catch(err){
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).json(err);
  }
}


const deletenotification = async(res,req) =>{
  const id = req.params.id;
  await Notification.findByIdAndDelete(id,(err,result)=>{
    if(err){
      return res.status(500).json({error:'Occured error deleting notification'})
    }
    res.redirect('/All-Notifiaciton');
  })
}
module.exports = {createNotificationMember,allnotificationMembers,deletenotification,indvNotificationMember,twoEntityNotificationMember};