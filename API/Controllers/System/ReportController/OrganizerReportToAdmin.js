const OrganizerReport = require("../../../Models/OrganizerModels/organizerReportmodel/organizerreportforsuperadmin");
const BadRequestError = require('../../../Error_Handlers/badRequestError');

const nodemailer = require('nodemailer');
const organisationModel = require("../../../Models/OrganizerModels/organisationModel");
require('dotenv').config();


const reportToAdmin = async (req,res) =>{
  console.log(req.body);
  console.log("calling...");
    const {phoneNumber,problem} = req.body;
    const organizationId = req.body.organizationId;
    const found = await organisationModel.findById({_id:organizationId});
    const email = found.email;
    const organizationName = (found.firstName + found.middleName + found.lastName);
    console.log(req.body);
    if(!organizationName) throw new BadRequestError('must provide organizationName');
    if(!email) throw new BadRequestError('need email');
    if(!organizationId) throw new BadRequestError('need organization id');
    if(!phoneNumber) throw new BadRequestError('need phoneNumber');
    if(!problem) throw new BadRequestError('need to mention problem');
    
    const ReportAdminCreated = await OrganizerReport.create({...req.body,organizationId:organizationId,organizationName:organizationName});
        //await ReportAdminCreated.save();
        console.log(ReportAdminCreated);
    
    const transporter = nodemailer.createTransport({
      host: 'smtp.gmail.com',
      port: 587,
      secure: false, // true for 465, false for other ports
      auth: {
        user: process.env.APP_EMAIL,
        pass: process.env.APP_PASSWORD
      }
    });
    const mailOptions = {
        from: email,//automatically it should fetch user email to send mail
        to: process.env.APP_EMAIL,
        subject: `Report by '${organizationName} id is '${organizationId}`,
        text: problem
      };
      // send email using nodemailer
    transporter.sendMail(mailOptions, (error, info) => {
        if (error) {
        console.log(error);
        res.status(500).json('An error occurred while sending the report');
        }   else {
             console.log('Report sent: ' + info.response);
             res.status(200).json('Report send successfully...')
                 }
  });
}
const deleteReport = async(req,res) =>{
  try{
    const id = req.params.id;
    const deleted = await OrganizerReport.findOneAndDelete({_id:id});
        return res.status(200).json({message:'deleted successfully',deleted:deleted});
      }
     catch(error){
      return res.status(400).json({error:error}); 
    }
  }
  const searchReport = async (req,res) =>{
    try{
    const id = req.params.id;
    const found = await OrganizerReport.findById({_id:id});
      return res.status(200).json({message:'found the report',found:found});
    }
   catch(error){
      return res.status(500).json({error:error});
    }
  }

  const Allreports = async (req,res) =>{
    try{
    const found = await OrganizerReport.find({}).sort({createdAt: -1});
    return res.status(200).json({message:'All the Report',found:found});
      }
      catch(error){
        return res.status(500).json({error:error});
    }
  }
  const searchReportofOrganizer = async (req,res) =>{
    console.log("i am called");
    try{
    const organizerId = req.params.organizerId;
    const searched = await OrganizerReport.find({organizationId:organizerId});
      return res.status(200).json({messge:'Found the report',searched:searched});
    }
    catch(error){
    return res.status(500).json({error:error})
    }
  }
  module.exports = {deleteReport,reportToAdmin,searchReport,Allreports,searchReportofOrganizer}