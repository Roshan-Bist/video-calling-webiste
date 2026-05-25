const BadRequestError = require('../../../Error_Handlers/badRequestError');
const CustomerReport = require('../../../Models/UsersModels/customerReportmodel/CustomerReportModel');
require('dotenv').config();
const nodemailer = require('nodemailer');



const createReport =  async (req,res) =>{
    const {customerName,customerId,email,phoneNumber,totalTicketsPurchased,problem} = req.body;
    if(!customerName) throw new BadRequestError("need customerName");
    if(!customerId) throw new BadRequestError('Need customerId');
    if(!email) throw new BadRequestError('need email');
    if(!phoneNumber) throw new BadRequestError('need phone Number');
    if(!totalTicketsPurchased) throw new BadRequestError('need totalticket purchased');
    if(!problem) throw new BadRequestError('need to mention problem');
   
    const ReportCreated = await CustomerReport.create({...req.body});
    console.log(ReportCreated);
   //res.set to set the http header field to a value
    //res.status(StatusCodes.CREATED).json({message:" report create succesfully"});
    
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
        from: email,//fetch user email automatically
        to: process.env.APP_EMAIL,
        subject: `Report from ${customerId}'/t'${customerName},`,
        text: problem
      };
      // send email using nodemailer
    transporter.sendMail(mailOptions, (error, info) => {
        if (error) {
        console.log(error);
        res.status(500).send('An error occurred while sending the report');
        }   else {
             console.log('Report sent: ' + info.response);
             res.send('Report sent successfully');
           }
  });
};
const Allreport = async (req,res) =>{
  try{
  const found = await CustomerReport.find({}).sort({CreatedAt: -1})
  return res.status(200).json({message:'All the report',found:found});
  }catch(error){
    return res.status(400).json({error:error})
  }
}
const updateReport = async (req,res) =>{
  const id = req.params.id;
    const updated = await CustomerReport.findByIdAndUpdate(
        id,
        {$set: {customerName:req.body.customerName,phoneNumber:req.body.phoneNumber,
          totalTicketPurchased:req.body.totalTicketPurchased,problem: req.body.problem,
        email:req.body.email}},{new:true},
        (err) =>{
            if(err){
                return res.status(500).json({error: 'occured error updating '});
            }
            res.json({message:'Reported has been updated',updated:updated});
        }
    )
}
const deleteReport = async (req,res) =>{
  try{
    const id = req.params.id
    const deleted = await CustomerReport.findOneAndDelete({_id:id})
    return res.status(200).json({message:'sucessfully deleted the report',deleted:deleted});
  }catch(error){
    return res.status(400).json({error:error})
  }
}
const searchReport = async (req,res) =>{
  try{
  const id = req.params.id;
  const found = await CustomerReport.findOne({_id:id});
  return res.status(200).json({message:'found the report',found:found});
}catch(error){
  return res.status(400).json({error:error});
  }
}
module.exports = {searchReport,createReport,Allreport,updateReport,deleteReport};