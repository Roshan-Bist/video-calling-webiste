const router = require("express").Router();

const sendingmail = require("../../../Controllers/Organizer/emailController/emailcontroller");

router.post('/sendmail',sendingmail)

module.exports = router;
