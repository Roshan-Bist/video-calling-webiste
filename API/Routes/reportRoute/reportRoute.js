const router = require("express").Router();
const reportController = require('../../Controllers/System/ReportController/CustomerReports');
const organizerReportController = require('../../Controllers/System/ReportController/customerReportOrganizer');
const ReportToAdmin = require('../../Controllers/System/ReportController/OrganizerReportToAdmin');

//customer report to admin
router.route("/All").get(reportController.Allreport);
router.route("/createReport").post(reportController.createReport);
// router.post('/Create-report',reportController.createReport);
// router.get('/All-report',reportController.Allreport);
router.put('/Update-report/:id',reportController.updateReport);
router.delete('/delete-report/:id',reportController.deleteReport);
router.get('/Search-report/:id',reportController.searchReport);

//customer report of organizer 
router.post('/report-organizer',organizerReportController.createReport);
router.delete('/delete-report-organizer/:id',organizerReportController.deleteReportofOrganizer);
// router.get('/search-report-organizer/:id',organizerReportController.searchReportofOrganizer);
router.get('/All-report-organizer',organizerReportController.Allreports);

//organizer report to admin
router.post('/reportTo-admin',ReportToAdmin.reportToAdmin);
router.get('/All-report-admin',ReportToAdmin.Allreports);
router.delete('/delete-report-admin/:id',ReportToAdmin.deleteReport);
router.get('/search-report-admin/:id',ReportToAdmin.searchReport);
router.get('/organizerReports/:organizerId',ReportToAdmin.searchReportofOrganizer);

module.exports = router;