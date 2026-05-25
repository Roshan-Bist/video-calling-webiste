const ScannerModel  = require('../../Models/ticketScanner/ScaningQRModel')
const EventModel = require('../../Models/eventModel/eventModel')
const qrScanner = require('qr-scanner');

const image ='get the image through scanning qr code';

getTicketId(image)
 .then((decodedData)=>{
  ScanQRCode(decodedData);
})
  .catch((error)=>{
    console.log('Error getting ticket Id:',error);
  })

const getTicketId  = async(image)=>{
  try{
  //image : ...........provide the image source(camera stream or image file)
  const decodedData = await qrScanner.scan(image);
  return decodedData;
 }
 catch(error){
      console.log('error scanning qrCode',error)
      throw error;
 }
}



const ScanQRCode = async (ticketId) => {
  try {
    // Read ticket data from database
    const event = await EventModel.findOne({ tickets: ticketId });

    if (!event) {
      console.log("Invalid ticket ID");
      return;
    }

    // Verify that the ticket has not already been scanned
    if (event.tickets.indexOf(ticketId) === -1) {
      console.log("This ticket has already been scanned");
      return;
    }

    // Verify that the QR code is valid
    const qrCodeData = fs.readFileSync(`./${ticketId}.png`);
    const qrCodeText = QRCode.toString(qrCodeData);
    if (qrCodeText !== ticketId) {
      console.log("Invalid QR code");
      return;
    }

    // Update ticket status in database
    event.tickets = event.tickets.filter((id) => id !== ticketId);
    await event.save();

    console.log("Ticket validated successfully");
  } catch (error) {
    console.error(error);
  }
};
