const router=require("express").Router();
const {emailValidator,sessionChecker}=require("../../Controllers/otherController/otherController");
const organizerEmailValidator=require("../../Controllers/otherController/organizerEmailValidator/organizerEmailValidator");
router.route("/organizer/confirmation/:token").get(organizerEmailValidator);
router.route("/confirmation/:token").get(emailValidator);
router.route("/admin/session").get(sessionChecker);
module.exports=router;