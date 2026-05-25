const router = require('express').Router();
const {fetchCustomers,fetchOrganization}=require("../../Controllers/System/fetcherController/systemFetcher");
const {verifyAdminSession,verifyOrganizerSession,destroySession}=require("../../Controllers/System/sessionController/sessionController");
const blogController = require('../../Controllers/System/blogController/blogController');


router.route("/customers").get(fetchCustomers);
router.route("/organizers").get(fetchOrganization);
router.route("/admin/session").get(verifyAdminSession);
router.route("/organizer/session").get(verifyOrganizerSession); 
router.route("/session/:target").delete(destroySession); 

//blog Route
router.post('/blog/create-blog',blogController.create_Blog);
router.get('/blog/index-blog', blogController.index_Blog);
router.patch('/blog/update-blog/:id',blogController.update_Blog);
router.delete('/blog/delete-blog/:id',blogController.delete_Blog);
router.get('/blog/search-blog/:id', blogController.search_Blog);

module.exports = router; 