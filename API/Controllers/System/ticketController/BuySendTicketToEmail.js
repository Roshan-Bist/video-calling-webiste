const axios = require('axios');
const nodemailer = require('nodemailer');
const fs = require('fs');
const PDFDocument = require('pdfkit');
require("dotenv").config()
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
const QRCode = require('qrcode');
const InvoiceData = require('../../../Models/SystemModels/invoiceModel/invoicemodel');
const PaidticketData = require('../../../Models/SystemModels/ticketModel/ticketModel');
const FreeTicektData = require('../../../Models/SystemModels/ticketModel/freeTicketModel');
const userModel = require('../../../Models/UsersModels/userModel');
const eventModel = require('../../../Models/eventModel/eventModel');
const couponModel = require('../../../Models/OrganizerModels/cuponModel/couponomdel');
const BadRequestError = require('../../../Error_Handlers/badRequestError');
const TaxModel = require('../../../Models/AdminModels/taxSchemaModel/taxSchema');
const OrganizerModel = require('../../../Models/OrganizerModels/organisationModel');
const serviceChargeModel =require('../../../Models/SystemModels/ServiceChargeModel/serviceChargeModel');
const ticketsModel = require('../../../Models/SystemModels/ticketModel/ticketCollection')
// const Publishable_Key = process.env.STRIPE_PUBLIC_KEY;

const initiateUrl = "https://a.khalti.com/api/v2/epayment/initiate/"
const verificationUrl = 'https://a.khalti.com/api/v2/epayment/lookup/'
const Khalti_key = process.env.KhaltiAuth_KEY;
const authorizationKey = Khalti_key;
const dataCache = new Map();


function generateTicketNumber(prefix, length) {
  const randomNumber = Math.floor(Math.random() * Math.pow(10, length));
  const ticketNumber = prefix + randomNumber.toString().padStart(length, '0');
  return ticketNumber;
}

  const buyPaidticket = async(req,res) =>{
    try{
      console.log('buyingg...');
      const customerid = req.body.customerId;
      let tickets= [];
      
      const id  = req.body.ticketId;
      const couponCode = req.body.couponname || 'No Discount';
      const numberOfTicket = req.body.numberOfTicket;

      console.log(id,customerid);
      // const ticketType = req.params.TicketName;
      // const organizerid = req.params.organizerId;
      const paidTicketDatas = await PaidticketData.findOne({_id:id}); // add if necssaryTicketName:ticketType
      
      const organizerid = paidTicketDatas.organizerId; 
      console.log(organizerid);

      //find event Name
      const eventData = await eventModel.findById({_id:paidTicketDatas.EventId})
      const eventName = eventData.title;
      

    //find organizer details
      const found = await OrganizerModel.findOne({_id: organizerid}); 

      console.log(paidTicketDatas,found);

      const Tax = await TaxModel.findOne({country:found.country});
      const amount = paidTicketDatas.Price;

      const location = paidTicketDatas.EventLocation;
      const customer = await userModel.findOne({_id:customerid});
      const serviceCharge = await serviceChargeModel.findOne({_id: paidTicketDatas.service})
      const customerName = (customer.firstName + customer.middleName + customer.lastName);

      const Date = paidTicketDatas.EventDate;
      const hours = Date.getHours().toString().padStart(2, '0');
      const minutes = Date.getMinutes().toString().padStart(2, '0');
      const seconds = Date.getSeconds().toString().padStart(2, '0');

      const eventTime = hours +':'+ minutes +':'+ seconds;

      const day = Date.getDate().toString().padStart(2, '0');
      const month = (Date.getMonth() + 1).toString().padStart(2, '0');
      const year = Date.getFullYear();

      const eventDate = year +'/'+ month + '/'+ day;

      
      if (!paidTicketDatas) {
        return res.status(400).json({ message: 'Invalid ticket ID or ticket type' });
      }
  
      //get from the user
      
      console.log(numberOfTicket)
      console.log(amount)
      const ticketAvailable = paidTicketDatas.TicketQuantity - paidTicketDatas.TicketSold;
      console.log(ticketAvailable);

      //condition whether the ticket is available or not?
      if(numberOfTicket > paidTicketDatas.MaximumTicketPerOrder){
        return res.status(400).json({message:'please enter valid number of ticket less than maxmimum ticekt per order ie;',paidTicektDatas: paidTicektDatas.MaximumTicketPerOrder});
      }
      if(paidTicketDatas.TicketQuantity === paidTicketDatas.TicketSold){
        return res.status(400).json({message:'No ticket Available'});
      }
      if(numberOfTicket > ticketAvailable  ){
        return res.status(400).json({message:'ticket available',ticketAvailable:ticketAvailable});
      }
      let totalAmount;
      let couponDiscount;
      // if user apply Coupon or Coupon is valid or not?

      if(couponCode === 'No Discount'){
         totalAmount  = amount * numberOfTicket + amount*(Tax.chargePercentage/100) + (serviceCharge.ChargeAmountPercentage / 100);
         couponDiscount = 0; 
      }else{
        const Coupon = await couponModel.findOne({code:couponCode});
        if((Coupon.maxUsage === Coupon.usage) || (Coupon.status === 'inactive')){
          Coupon.status = 'inactive';
          await Coupon.save();
          throw new BadRequestError(`can't apply coupon it reached limit or coupon has been deactive!`);
        }
        else{
          totalAmount = (amount* numberOfTicket)-((amount * numberOfTicket) * (Coupon.discount)/100);
          couponDiscount = ((amount * numberOfTicket) * (Coupon.discount)/100)
          Coupon.usage = Coupon.usage + 1;
          await Coupon.save();
        }
      }
      totalAmount = totalAmount + taxAmount + serviceChargeAmount;

      console.log(totalAmount);
      console.log(couponDiscount);

      // const paying = async () = {
        console.log(" i am called");
        let status;
        const token = req.body.token;
        try {
          await stripe.charges.create({
            source: token.id,
            amount: totalAmount,
            currency: 'usd',
          });
          console.log("working...");
          const createPdfTicket = async () => {
            const doc = new PDFDocument();
            doc.pipe(fs.createWriteStream('ticket.pdf'));
            doc.fontSize(18).text('Event Ticket');
            doc.fontSize(12).text(`Event: ${eventName}`);
            doc.fontSize(12).text(`Location: ${location}`);
            doc.fontSize(12).text(`Date: ${eventDate}`);
            doc.fontSize(12).text(`Time: ${eventTime}`);
            for(let i = 0; i< numberOfTicket; i++){
              const prefix = eventName;
              const length = 8;
              // Example usage
              const ticketNumber = generateTicketNumber(prefix, length);
              
              await ticketsModel.create({
                eventId:paidTicketDatas.EventId,
                eventPlace:location,
                ticektNumber:ticketNumber
              })

              tickets.push(ticketNumber);

            doc.fontSize(12).text(`Ticket Number: ${ticketNumber}`);
            const qrImage = await QRCode.toBuffer(`https://example.com/validate/${ticketNumber}`);
            doc.image(qrImage, { fit: [200, 200] });
          }
          doc.end();
        }
        // send ticket by email
        const transporter = nodemailer.createTransport({
          host: 'smtp.gmail.com',
          port: 587,
          secure: false, // true for 465, false for other ports
          auth: {
            user: process.env.APP_EMAIL,
            pass: process.env.APP_PASSWORD
          }
        });
        await createPdfTicket();

        await transporter.sendMail({
          from: process.env.APP_EMAIL,
          to: customer.email,
          subject: `Your ticket for ${eventName}`,
          attachments: [
            {
              filename: 'ticket.pdf'
            }
          ]
        });
          
          paidTicketDatas.TicketSold = paidTicketDatas.TicketSold + numberOfTicket;
          await paidTicketDatas.save();
    
          const createInvoice = await InvoiceData.create({
            eventid: paidTicketDatas.EventId,
            eventPlace: location,
            eventName: eventName,
            organizerid: organizerid,
            customerName: customerName,
            customerEmail: customer.email,
            ticketName: paidTicketDatas.TicketName,
            tickets:tickets,
            numberOfTicket: numberOfTicket,
            price : paidTicketDatas.Price,
            paymentMethod: 'STRIPE',
            tokenNumber: token.id,
            subtotal: (amount * numberOfTicket) - (amount * (Tax.chargePercentage / 100)) - ((amount * numberOfTicket) * (serviceCharge.ChargeAmountPercentage / 100)),
            couponDiscount: couponDiscount,
            tax: amount*(Tax.chargePercentage/100),
            serviceCharge: (amount * numberOfTicket)*(serviceCharge.ChargeAmountPercentage/100),
            total: totalAmount,
            Status: 'completed'
          });
          console.log("done creating invoice pdf");
          // send invoice through email
          const doc = new PDFDocument();
    
    // Generate PDF content based on createInvoice data
    doc.text(createInvoice.toString());
    
    // Create a buffer to store the PDF content
    const buffers = [];
    doc.on('data', (buffer) => buffers.push(buffer));
    doc.on('end', () => {
      const pdfBuffer = Buffer.concat(buffers);
    // Finalize the PDF and end the document
     
        
      const mailOptions = {
        from: process.env.APP_EMAIL,
        to: customer.email,
        subject: 'Invoice for Event Ticket',
        text: 'Please find your invoice attached.',
        attachments: [
          {
            filename: 'invoice.pdf',
            content: pdfBuffer,
          },
        ],
      };
      transporter.sendMail(mailOptions, (error, info) => {
        if (error) {
          console.error('Error sending email:', error);
        } else {
          console.log('Email sent:', info.response);
        }
      });
    });
    doc.end();
          status = 'success';
          res.json({ status });
        } catch (error) {
          console.log(error);
          status = 'Failure';
          res.json({error, status})
        }
        //  res.json({ error, status });
      // };
    }
    catch(error){
      return res.status(400).json({error:error});
    }
  }


  
  // for Free ticket
  const GetFreeTicket = async(req,res) =>{
    console.log("free...")
    try{
      const id  = req.body.ticketId;
      const FreeTicketDatas = await FreeTicektData.findOne({_id:id});
      console.log(FreeTicketDatas)

      const customerid = req.body.customerId;
      const customer = await userModel.findOne({_id:customerid});
      const customerName = (customer.firstName + customer.middleName + customer.lastName);
      console.log(customerName)

      const Date = FreeTicketDatas.EventDate;
      const hours = Date.getHours().toString().padStart(2, '0');
      const minutes = Date.getMinutes().toString().padStart(2, '0');
      const seconds = Date.getSeconds().toString().padStart(2, '0');

      const eventTime = hours +':'+ minutes +':'+ seconds;

      const day = Date.getDate().toString().padStart(2, '0');
      const month = (Date.getMonth() + 1).toString().padStart(2, '0');
      const year = Date.getFullYear();

      const eventDate = year +'/'+ month + '/'+ day;
      const eventData = await eventModel.findOne({_id:FreeTicketDatas.eventId});
      const eventName = eventData.title;
      const eventLocation = FreeTicketDatas.EventLocation;

      
      // function generateTicketNumber(prefix, length) {
      //   const randomNumber = Math.floor(Math.random() * Math.pow(10, length));
      //   const ticketNumber = prefix + randomNumber.toString().padStart(length, '0');
      //   return ticketNumber;
      // }
      const numberOfTicket = req.body.numberOfTicket;

      const ticketAvailable = FreeTicketDatas.TicketQuantity - FreeTicketDatas.ticketSold;
      console.log(ticketAvailable);

      //condition whether the ticket is available or not?
      if(numberOfTicket > FreeTicketDatas.MaximumTicketPerOrder){
        return res.status(400).json({message:'please enter valid number of ticket less than maxmimum ticekt per order ie;',paidTicektDatas: paidTicektDatas.MaximumTicketPerOrder});
      }
      if(FreeTicketDatas.TicketQuantity === FreeTicketDatas.TicketSold){
        return res.status(400).json({message:'No ticket Available'});
      }
      if(numberOfTicket > ticketAvailable  ){
        return res.status(400).json({message:'ticket available',ticketAvailable:ticketAvailable});
      }
      const createPdfTicket = async () => {
        const doc = new PDFDocument();
        doc.pipe(fs.createWriteStream('Freeticket.pdf'));
        doc.fontSize(18).text('Event Ticket');
        doc.fontSize(12).text(`Event: ${customerName}`);
        doc.fontSize(12).text(`Event: ${eventName}`);
        doc.fontSize(12).text(`Location: ${eventLocation}`);
        doc.fontSize(12).text(`Date: ${eventDate}`);
        doc.fontSize(12).text(`Time: ${eventTime}`);
        for(let i = 0; i< numberOfTicket; i++){
          const prefix = 'TICKET-';
          const length = 8;
          // Example usage
          const ticketNumber = generateTicketNumber(prefix, length);

          await ticketsModel.create({
            eventId:FreeTicketDatas.eventId,
            eventPlace:eventLocation,
            ticektNumber:ticketNumber
          })

        doc.fontSize(12).text(`Ticket Number: ${ticketNumber}`);
        const qrImage = await QRCode.toBuffer(`https://example.com/validate/${ticketNumber}`);
        doc.image(qrImage, { fit: [200, 200] });
      }
      doc.end();
    }
    // send ticket by email
    const transporter = nodemailer.createTransport({
      host: 'smtp.gmail.com',
      port: 587,
      secure: false, // true for 465, false for other ports
      auth: {
        user: process.env.APP_EMAIL,
        pass: process.env.APP_PASSWORD
      }
    });
    await createPdfTicket(FreeTicketDatas);
    await transporter.sendMail({
      from: process.env.APP_EMAIL,
      to: customer.email,
      subject: `Your ticket for ${eventData.title}`,
      attachments: [
        {
          filename: 'Freeticket.pdf'
        }
      ]
    });
    return res.status(200).json({message:"Free Ticket send successfully..."});
    }
    catch(error){
      res.status(400).json({error:error});
    }
  }

const kahltiPayment = async(req,res)=>{
  try{
    console.log('buyingg...');
    const website_url = req.body.website_url;
    const customerid = req.body.customerId;
    let tickets = [];
    
    const id  = req.body.ticketId;
    const couponCode = req.body.couponname || 'No Discount';
    const numberOfTicket = req.body.numberOfTicket;

    console.log(id,customerid);
    // const ticketType = req.params.TicketName;
    // const organizerid = req.params.organizerId;
    const paidTicketDatas = await PaidticketData.findOne({_id:id}); // add if necssaryTicketName:ticketType
    console.log('line no. 385',paidTicketDatas);

    const organizerid = paidTicketDatas.organizerId; 
    console.log('line no. 388',organizerid);

    console.log('paidTicketDatas.EventId',paidTicketDatas.EventId.toString())
    //find event Name
    const eventData = await eventModel.findOne({_id:paidTicketDatas.EventId})
    console.log('line 393')
    const eventName = eventData.title;
    console.log('eventData',eventData)

  //find organizer details
    const found = await OrganizerModel.findOne({_id: organizerid}); 
    console.log('found',found);

    

    const Tax = await TaxModel.findOne({country:found.country});
    const amount = paidTicketDatas.Price;

    console.log('Tax',Tax)

    const location = paidTicketDatas.EventLocation;

    const customer = await userModel.findOne({_id:customerid});
    
    console.log('customer',customer);

    const serviceCharge = await serviceChargeModel.findOne({_id: paidTicketDatas.service})

    console.log('serviceCharge',serviceCharge);

    const customerName = (customer.firstName + customer.middleName + customer.lastName);

    console.log('customerName',customerName);

    const dateString  = paidTicketDatas.EventDate;

    const eventDateObj = new Date(dateString);
    
    console.log('Date',eventDateObj );

    const hours = eventDateObj .getHours().toString().padStart(2, '0');
    const minutes = eventDateObj .getMinutes().toString().padStart(2, '0');
    const seconds = eventDateObj .getSeconds().toString().padStart(2, '0');

    console.log('line no 428');

    const eventTime = hours +':'+ minutes +':'+ seconds;

    console.log('eventTime',eventTime);

    const day = eventDateObj .getDate().toString().padStart(2, '0');
    const month = (eventDateObj .getMonth() + 1).toString().padStart(2, '0');
    const year = eventDateObj .getFullYear();

    const eventDate = year +'/'+ month + '/'+ day;

    
    if (!paidTicketDatas) {
      return res.status(400).json({ message: 'Invalid ticket ID or ticket type' });
    }

    //get from the user

    
    
    console.log(numberOfTicket)
    console.log(amount)
    const ticketAvailable = paidTicketDatas.TicketQuantity - paidTicketDatas.TicketSold;
    console.log(ticketAvailable);

    //condition whether the ticket is available or not?
    if(numberOfTicket > paidTicketDatas.MaximumTicketPerOrder){
      return res.status(400).json({message:'please enter valid number of ticket less than maxmimum ticekt per order ie;',paidTicektDatas: paidTicektDatas.MaximumTicketPerOrder});
    }
    if(paidTicketDatas.TicketQuantity === paidTicketDatas.TicketSold){
      return res.status(400).json({message:'No ticket Available'});
    }
    if(numberOfTicket > ticketAvailable  ){
      return res.status(400).json({message:'ticket available',ticketAvailable:ticketAvailable});
    }
    let totalAmount;
    let couponDiscount;
    // if user apply Coupon or Coupon is valid or not?

    if(couponCode === 'No Discount'){
       totalAmount  = amount * numberOfTicket;
       console.log('pervious TotalAmount',totalAmount);
       couponDiscount = 0; 
    }else{
      const Coupon = await couponModel.findOne({code:couponCode});
      if((Coupon.maxUsage === Coupon.usage) || (Coupon.status === 'inactive')){
        Coupon.status = 'inactive';
        await Coupon.save();
        throw new BadRequestError(`can't apply coupon it reached limit or coupon has been deactive!`);
      }
      else{
        totalAmount = (amount* numberOfTicket)-((amount * numberOfTicket) * (Coupon.discount)/100);
        couponDiscount = ((amount * numberOfTicket) * (Coupon.discount)/100)
        Coupon.usage = Coupon.usage + 1;
        await Coupon.save();
      }
    }

    const subTotal = (amount * numberOfTicket) - (amount * (Tax.chargePercentage / 100)) - ((amount * numberOfTicket) * (serviceCharge.ChargeAmountPercentage / 100))
    const serviceChargeAmount = (amount * numberOfTicket)*(serviceCharge.ChargeAmountPercentage/100);
    const taxAmount = amount*(Tax.chargePercentage/100);

    totalAmount = totalAmount + taxAmount + serviceChargeAmount;
    
    console.log("totalAmount",totalAmount);
    console.log('taxAmount',taxAmount)
    console.log('serviceChargeAmunt',serviceChargeAmount)
    console.log("couponDiscount",couponDiscount);
  

    // const paying = async () = {
      console.log(" i am called");
      
      const data ={
        customerid:customerid,
        subTotal:subTotal,
        location:location,
        eventTime:eventTime,
        eventDate:eventDate,
        numberOfTicket:numberOfTicket,
        serviceCharge:serviceChargeAmount,
        tax:taxAmount,
        couponDiscount:couponDiscount
      }


      const Payload = {
        "website_url": website_url,
        "return_url" : `https://localhost:5000/api/V1/users/khalti/payment/success`,
        "amount": totalAmount*100,
        "purchase_order_id":id,
        "purchase_order_name":eventName,
        "product_details": tickets, 
        "customer_info":{
        "name": customerName,
        "email": customer.email,
      }
    }
    const initiateResponse = await axios.post(initiateUrl, Payload, {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Key ${authorizationKey}`
      }
    });
  

      if (initiateResponse.data.pidx) {
        const orderId = initiateResponse.data.pidx;
        const cacheTimeout = 3600000;
        console.log('orderId',orderId);
        dataCache.set(orderId,{data:data ,cacheDate: new Date()});

        setTimeout(() => {
          removeExpiredCacheEntry(initiateResponse.data.pidx,cacheTimeout);
        }, cacheTimeout);

        return res.json(initiateResponse.data.payment_url);


      }
  }
  catch(error){
    return res.status(500).json({message:"something went wrong!!!",error})
  }
}




const khaltiPaymentSccusses = async(req,res) =>{
  console.log('line starting 568')
  // try{
    let ticketDetails = null;
    let tickets = [];
    const {amount,transactionId,purchase_order_id, pidx} = req.query;
    console.log('i am inside khalti payment success');
    console.log('pidx:',pidx);

    if(dataCache.has(pidx)){
      ticketDetails = dataCache.get(pidx)
    }
    console.log(ticketDetails);
 
    console.log('i am here line 577');
    console.log('purchaserderId',purchase_order_id);
    const paidTicketDatas = await PaidticketData.findOne({_id:purchase_order_id});

    
    const eventData = await eventModel.findById({_id:paidTicketDatas.EventId})
    const eventName = eventData.title;

    const customer = await userModel.findOne({_id:ticketDetails?.data?.customerid});

    console.log('customer',customer);
    

    const customerName = (customer?.firstName + customer?.middleName + customer?.lastName);

    console.log('customerName',customerName);


    const verificationResponse = await axios.post(
      verificationUrl,
      { pidx },
      {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Key ${authorizationKey}`
        }
      }
    );

    if (verificationResponse.data.status === 'Completed'){

      console.log('line no 606')

      console.log('numberOfTicket',ticketDetails?.data?.numberOfTicket)
      paidTicketDatas.TicketSold = paidTicketDatas.TicketSold + ticketDetails?.data?.numberOfTicket;
      await paidTicketDatas.save();

      
  const createPdfTicket = async () => {
    
    const timestamp = new Date().getTime(); // Get current timestamp
    const pdfFileName = `ticket_${timestamp}.pdf`;
    const doc = new PDFDocument();
    
    doc.pipe(fs.createWriteStream(pdfFileName));
    doc.fontSize(18).text('Event Ticket');
    doc.fontSize(12).text(`Event: ${eventName}`);
    doc.fontSize(12).text(`Location: ${ticketDetails?.data?.location}`);
    doc.fontSize(12).text(`Date: ${ticketDetails?.data?.eventDate}`);
    doc.fontSize(12).text(`Time: ${ticketDetails?.data?.eventTime}`);
    
    for(let i = 0; i< ticketDetails?.data?.numberOfTicket; i++){
      const prefix = 'TICKET-';
      const length = 8;
      // Example usage
      const ticketNumber = generateTicketNumber(prefix, length);

      await ticketsModel.create({
        eventId:eventData._id,
        eventPlace:ticketDetails?.data?.location,
        ticketNumber:ticketNumber
      })

      tickets.push(ticketNumber);

    doc.fontSize(12).text(`Ticket Number: ${ticketNumber}`);
    const qrImage = await QRCode.toBuffer(`https://example.com/validate/${ticketNumber}`);
    doc.image(qrImage, { fit: [200, 200] });
  }
  doc.end();
}

await createPdfTicket();

  const createInvoice = await InvoiceData.create({
    eventid: paidTicketDatas.EventId,//done
    eventPlace: ticketDetails?.data?.location,//done
    eventName: eventName,//done
    organizerid: paidTicketDatas?.organizerId,//done
    customerName: customerName,//done
    customerEmail: customer?.email,//done
    ticketName: paidTicketDatas.TicketName,//done
    tickets:tickets,//done
    numberOfTicket: ticketDetails?.data?.numberOfTicket, //done
    price : paidTicketDatas.Price,//done
    paymentMethod: 'KHALTI',//done
    transcationId:transactionId,//done
    subtotal: ticketDetails?.data?.subTotal,//done
    couponDiscount: ticketDetails?.data?.couponDiscount,//done
    tax: ticketDetails?.data?.tax,//done
    serviceCharge: ticketDetails?.data?.serviceCharge,//done
    total: amount/100,//done
    Status: 'completed'
  });
  const doc = new PDFDocument();

  doc.text(createInvoice.toString());
    
  // Create a buffer to store the PDF content
  const buffers = [];
  doc.on('data', (buffer) => buffers.push(buffer));
  doc.on('end', () => {
    const pdfBuffer = Buffer.concat(buffers);
  // Finalize the PDF and end the document
   
      
    const mailOptions = {
      from: process.env.APP_EMAIL,
      to: customer.email,
      subject: 'Invoice for Event Ticket',
      text: 'Please find your invoice attached.',
      attachments: [
        {
          filename: 'invoice.pdf',
          content: pdfBuffer,
        },
      ],
    };
    transporter.sendMail(mailOptions, (error, info) => {
      if (error) {
        console.error('Error sending email:', error);
      } else {
        console.log('Email sent:', info.response);
      }
    });
  });
  doc.end();

  const transporter = nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 587,
    secure: false, // true for 465, false for other ports
    auth: {
      user: process.env.APP_EMAIL,
      pass: process.env.APP_PASSWORD  
    }
  });


  await transporter.sendMail({
    from: process.env.APP_EMAIL,
    to: customer.email,
    subject: `Your ticket for ${eventName}`,
    attachments: [
      {
        filename: 'ticket.pdf'
      }
    ]
  });
    
return res.status(200).json({message:"Ticket has been send to your email. Please check... "})
}
// }
  // catch(error){
    // return res.status(500).json({message:"something went wrong..",error});
  // }


}

const deleteTicketCollection = async(req,res)=>{
  const {eventId,location} = req.body;
    try{
        const filterQuery = {
            eventId:eventId,
            eventPlace: location
        }
        const deleted = await ticketsModel.deleteMany(filterQuery)
        return res.status(200).json({ message: "Documents deleted successfully", deletedCount: deleted.deletedCount });
    }catch(error){
      return res.status(500).json({message:"something went wrong",error})
    }
}
module.exports = {buyPaidticket,GetFreeTicket,khaltiPaymentSccusses,kahltiPayment,deleteTicketCollection};