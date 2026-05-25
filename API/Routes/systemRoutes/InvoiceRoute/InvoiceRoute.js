const router = require('express').Router();

const Invoice = require('../../../Controllers/System/inVoiceController/invoicecontroller');

router.post('/create-invoice',Invoice.createInvoice);
router.delete('/delete-invoice/:id',Invoice.deleteInvoice);
router.get("/invoice/number",Invoice.getInvoiceNumber);
router.get('/All',Invoice.getAllInvoice);
router.get('/InvoiceOfOrganizer/:id',Invoice.getInvoiceOfOrganizer);

module.exports = router;