const router = require("express").Router();
const paidticket = require('../../../Controllers/System/ticketController/ticketController');
const freeticket = require('../../../Controllers/System/ticketController/freeTicketController');

//paid Ticket routes
router.post('/paidticket/create-ticket',paidticket.createTicket);
router.delete('/paidticket/delete-ticket/:id',paidticket.deleteTicket);
router.get('/paidticket/All-ticket',paidticket.AllTicket);
router.patch('/paidticket/update-ticket/:id',paidticket.updatepaidTicket);
router.get('/paidticket/search-paid-ticekt-ofevent/:id',paidticket.searchpaidticketofevent);
router.get('/paidticket/organizer-ticket/:id',paidticket.getOrganizerTickets);

//free Ticket routes
router.post('/freeticket/create-ticket',freeticket.createFreeTicket);
router.delete('/freeticket/delete-ticket/:id',freeticket.deleteFreeTicket);
router.get('/freeticket/All-ticket', freeticket.AllFreeTicket);
router.patch('/freeticket/update-ticket/:id',freeticket.updatefreeTicket);
router.get('/freeticket/search-free-ticket-ofevent/:id',freeticket.searchfreeticketofevent);

module.exports =router;