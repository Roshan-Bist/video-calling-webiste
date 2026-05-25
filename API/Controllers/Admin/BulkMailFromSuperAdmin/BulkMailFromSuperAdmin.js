const {StatusCodes}=require('http-status-codes');
require("dotenv").config()
const nodemailer = require('nodemailer');
const UserModel=require("../../../Models/UsersModels/userModel");
const EventModel=require("../../../Models/eventModel/eventModel");
const BadRequestError=require("../../../Error_Handlers/badRequestError");
  
const getUsersForEmail=async (organizerId)=>{
  const followers = await UserModel.find({ following: organizerId }).select("email");
  const attendees = await EventModel.find({ organizer: organizerId }).distinct("attendees");
  const users = await UserModel.find({ _id: { $in: attendees }}).select("email");
  //, email: { $nin: followers }  
  //.select('email')
  console.log([...followers, ...users]);
  return [...followers, ...users]; 

  //event model mah event attendees mah mero yo user ko id rakhidine
}  


const mailSender=async (req,res)=>{

  const {subject,message,organizerId}=req.body;

  if(!subject) throw new BadRequestError("Subject is not present in your email body");
  if(!message) throw new BadRequestError("Message is not present in your email body");
  if(!organizerId) throw new BadRequestError("Organizer is not present in your email body");

  try {
    const users = await getUsersForEmail(organizerId);
    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
        port: 587,
        auth: {
            user: process.env.APP_EMAIL,
            pass: process.env.APP_PASSWORD
        }, 
    });
    for (const user of users) {
      await transporter.sendMail({
        from: '"Event Right " <eventRight@example.com>',
        to: user.email,
        subject: subject,
        html: `<h5> ${message} </h5>`
      });
    }
    res.status(StatusCodes.OK).json({message:"Message succesfully sent to the targeted endpoints", sendStatus:true});
  } 
    catch (error) {
      res.status(StatusCodes.OK).json({message: error , sendStatus:false})
  } 
}
 
module.exports=mailSender;