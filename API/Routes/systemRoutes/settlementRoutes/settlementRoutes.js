const router = require('express').Router();

const settlementController = require('../../../Controllers/System/ReportController/SettlementReport');

router.post('/sendAdminNotification',settlementController.settlementNotification);
router.get('/getCodeVerification',settlementController.SendingVerificaitonCode);
router.get("/settlementReport/number",settlementController.getTotalSettlementReports);
router.post('/sendSettlementReportInvoice',settlementController.settlementDoneNotification);
router.get('/AllsettledReport',settlementController.GetAllSettledReport);
router.get('/settledReportOfOrganizer/:organizerid',settlementController.getSettledReportOfOrganizer);

module.exports = router; 