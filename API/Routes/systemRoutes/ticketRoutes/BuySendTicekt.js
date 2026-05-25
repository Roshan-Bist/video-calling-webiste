const router = require("express").Router();
const sendTicket = require('../../../Controllers/System/ticketController/BuySendTicketToEmail');

router.post('/paidticket/BuyPaidTicket',sendTicket.buyPaidticket);
router.post('/freeticket/GetFreeTicket',sendTicket.GetFreeTicket);
router.post('/payByKhalti/payment',sendTicket.kahltiPayment);
router.get('/khalti/payment/success',sendTicket.khaltiPaymentSccusses);
router.delete('/deleteTickets',sendTicket.deleteTicketCollection);

module.exports = router;
