const BadRequestError = require('../../../Error_Handlers/badRequestError');
require("dotenv").config()
const CustomerReportOrganizer = require('../../../Models/UsersModels/customerReportmodel/customerReportorganizerModel');
//const app = express();
//const BadRequestError=require("../../Error_Handlers/badRequestError"); 
//const bodyParser = require('body-parser');
//const OrganizationModel=require("../../Models/organisationModel");
const nodemailer = require('nodemailer');
//app.use(bodyParser.urlencoded({ extended: false }));
//app.use(bodyParser.json());
 
const createReport = async (req,res) =>{
    const {customerName,eventOrganizer,email,ticketsPurchased,problem,customerId} = req.body;
    if(!customerId) throw new BadRequestError('need id'); 
    if(!customerName) throw new BadRequestError('need customer name');
    if(!eventOrganizer) throw new BadRequestError('need event organizer');
    if(!email) throw new BadRequestError('need email');
    if(!ticketsPurchased) throw new BadRequestError('need total ticket purchase');
    if(!problem) throw new BadRequestError('need to specify problem');

    const reportOrganizer = await CustomerReportOrganizer.create({...req.body});
    console.log(reportOrganizer);

      // send email using nodemailer
      const transporter = nodemailer.createTransport({
        host: "smtp.gmail.com",
          port: 587,
          auth: {
              user: process.env.APP_EMAIL,
              pass: process.env.APP_PASSWORD
          }, 
      });
        await transporter.sendMail({
          from: email,
          to: process.env.APP_EMAIL,
          subject: `Report from ${customerId}'/t'${customerName},`,
          text: problem
        });
        
        res.status(200).json({message:'Reported successfully...'});
};
const Allreports = async (req,res) =>{
  try{
  const found = await CustomerReportOrganizer.find({}).sort({CreatedAt: -1});
        return res.status(500).json({message:'All the report',found:found});
    }
    catch(error){
    return res.status(200).json({error:error})
}
}
const deleteReportofOrganizer = async(req,res) =>{
  try{
  const id = req.params.id;
  const deleted = await CustomerReportOrganizer.findByIdAndRemove({_id:id});
   return res.status(200).json({message:'sucessfully deleted the report',deleted:deleted});
  }
  catch(error){
    return res.status(400).json({error:error});
  }
}

module.exports = {createReport,deleteReportofOrganizer,Allreports};

