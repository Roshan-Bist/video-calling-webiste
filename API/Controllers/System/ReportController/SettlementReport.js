const OrganizerModel = require("../../../Models/OrganizerModels/organisationModel");
const GetVerificationCode = require("../../../Models/SystemModels/settlementModel/verificationCodeofSettlement");
const randomstring = require('randomstring');
const fs = require('fs');
const PDFDocument = require('pdfkit');
const eventModel = require("../../../Models/eventModel/eventModel");
const nodemailer = require('nodemailer');
const settlementModel = require("../../../Models/SystemModels/settlementModel/settlementModel");
require("dotenv").config()

//send notification from organizer to admin:
const GetAllSettledReport = async (req, res) => {
  try {

    const { searchPattern, searchField } = req.query;
    const queryObject = {}


    if (searchPattern && searchField) {
      const regexPattern = new RegExp(searchPattern, 'i'); // 'i' for case-insensitive search
      queryObject[searchField] = {
        $regex: regexPattern,
      };
    }

    const limit = 10;
    const page = parseInt(req.query.page) || 1;
    const skipBy = (page - 1) * limit;

    const initialQuery = settlementModel.find(queryObject);
    if (limit) initialQuery.skip(skipBy).limit(limit);

    const AllSettledReport = await initialQuery;


    return res.status(200).json({ message: "all settled Report", AllSettledReport: AllSettledReport });
  } catch (error) {
    return res.status(500).json({ error: error });
  }
}

const getTotalSettlementReports=async (req,res)=>{
  const reportNumber = await settlementModel.countDocuments({});
  res.status(StatusCodes.OK).json({ number: reportNumber });
}
const settlementNotification = async (req, res) => {
  try {
    //get organizer name and email from the database;
    const organizerId = req.body.organizerId;
    const organizer = await OrganizerModel.findOne({ _id: organizerId });
    const organizerName = organizer.firstName + " " + organizer.middleName + " " + organizer.lastName;

    // get the event name from the database;

    const eventId = req.body.eventId;
    const event = await eventModel.findOne({ _id: eventId });
    const eventName = event.title;
    const eventDate = event.dateOfEvent;

    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 587,
      auth: {
        user: process.env.APP_EMAIL,
        pass: process.env.APP_PASSWORD
      },
    });
    await transporter.sendMail({
      from: organizer.email,
      to: process.env.APP_EMAIL,
      subject: `Settlement of Event Payment`,
      text: `Mr/Mrs ${organizerName} want to settle the payment of event: ${eventName} which was held on ${eventDate}`
    });

    res.status(200).json({ message: 'Reported successfully...' });

  } catch (error) {
    return res.status(500).json({ error: error });
  }
}

const SendingVerificaitonCode = async (req, res) => {
  try {
    const email = process.env.APP_EMAIL;
    const found = await GetVerificationCode.findOne({ email: email });
    if (found) {
      return res.status(500).json({ message: "Code has been already sent to your email plz check!!" });
    } else {

      // Generate a random verification code
      const code = randomstring.generate(6);

      // Store the code with the corresponding email and expiration time
      const expirationTime = Date.now() + 20 * 60 * 1000; // 10 minutes

      const sendcode = await GetVerificationCode.create({ email: email, code: code, expirationTime: expirationTime });
      console.log(sendcode);
      // Send the verification code via email
      const transporter = nodemailer.createTransport({
        host: "smtp.gmail.com",
        port: 587,
        auth: {
          user: process.env.APP_EMAIL,
          pass: process.env.APP_PASSWORD
        },
      });
      await transporter.sendMail({
        from: process.env.APP_EMAIL,
        to: process.env.APP_EMAIL,
        subject: 'Verification Code',
        text: `Your verification code is: ${code}`,
      });

      res.status(200).json({ message: 'Reported successfully...' });
    }
  }
  catch (error) {
    return res.status(500).json({ error: error });
  }
};





const settlementDoneNotification = async (req, res) => {
  console.log("working...")
  try {
    //get organizer name and email from the database;
    const organizerId = req.body.organizerId;
    console.log(organizerId)
    const organizer = await OrganizerModel.findOne({ _id: organizerId });
    const organizerName = organizer.firstName + " " + organizer.middleName + " " + organizer.lastName;

    // get the event name from the database;

    const eventId = req.body.eventId;
    const event = await eventModel.findOne({ _id: eventId });
    const eventName = event.title;
    const eventDate = event.dateOfEvent;
    const settlementAmount = req.body.settlementAmount;
    console.log(eventId, settlementAmount);
    const status = "completed";

    // get the code from the admin which was sent to email
    const code = req.body.code;

    const email = process.env.APP_EMAIL;

    // Verify the code and check for expiration
    const storedCode = await GetVerificationCode.findOne({ email: email });
    const Coded = storedCode.code;


    if (storedCode && storedCode.code === code) {

      const currentTime = Date.now();

      const expirationTime = new Date(storedCode.expirationTime);

      if (currentTime <= expirationTime.getTime()) {
        await storedCode.deleteOne({ email: email });

        const createSettlementReport = await settlementModel.create({ eventId: eventId, eventName: eventName, organizerId: organizerId, organizerName: organizerName, settlementAmount: settlementAmount, status: status });
        if (createSettlementReport) {
          event.settled = true;
          await event.save();
        } else {
          console.log("error setteling!!");
        }
        const Report = { 'eventName': eventName, 'organizerName': organizerName, 'settlementAmount': settlementAmount, 'status': status }
        console.log(Report);
        const doc = new PDFDocument();
        // doc.text(createSettlementReport.toString());
        doc.text(Report.toString());
        // Create a buffer to store the PDF content
        const buffers = [];
        doc.on('data', (buffer) => buffers.push(buffer));
        doc.on('end', () => {
          const pdfBuffer = Buffer.concat(buffers);

          const transporter = nodemailer.createTransport({
            host: "smtp.gmail.com",
            port: 587,
            auth: {
              user: process.env.APP_EMAIL,
              pass: process.env.APP_PASSWORD
            },
          });
          transporter.sendMail({
            from: process.env.APP_EMAIL,
            to: organizer.email,
            subject: `Settlement of Event Payment`,
            text: `Mr/Mrs ${organizerName} yours event: ${eventName} which was held on ${eventDate} downpayment has been done!!. plz go through the attached document(Invoice of event)..`,
            attachments: [
              {
                filename: 'settlementReport.pdf',
                content: pdfBuffer,
              },
            ],
          });
        });
        doc.end();
        res.status(200).json({ message: 'Reported successfully...', createSettlementReport: createSettlementReport });
      }
      else {
        res.status(401).send('Invalid verification code');
      }
    }

  } catch (error) {
    return res.status(500).json({ error: error });
  }
}

const getSettledReportOfOrganizer = async (req, res) => {
  try {
    const organizerid = req.params.organizerid;
    const found = await settlementModel.find({ organizerId: organizerid })
    return res.status(200).json({ message: "settled Report of Organizer are:", found: found });
  } catch (error) {
    return res.status(500).json({ error: error });
  }
}

module.exports = { getSettledReportOfOrganizer, SendingVerificaitonCode, settlementDoneNotification, settlementNotification, GetAllSettledReport,getTotalSettlementReports };