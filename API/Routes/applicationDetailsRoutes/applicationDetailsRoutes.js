const router = require('express').Router();
const {editApplicationDetails,getApplicationDetails}=require("../../Controllers/ApplicationDetailsController/applicationDetailsController");

router.route("/details").get(getApplicationDetails).patch(editApplicationDetails);

module.exports = router; 