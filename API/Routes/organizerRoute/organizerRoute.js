const router = require("express").Router();
const multer=require("multer");

const {registerOrganization,loginOrganization,deleteOrganization,updateOrganizerDetails,getOrganization,getIndvOrganizer,fetchOrganizerFollowers, updateOrganizerImages,getOrganizationNumber,sendEmail,verifyOtp}=require("../../Controllers/Organizer/organizationController/organizationController");


const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    return cb(null, '../public/images/'); // Destination folder for uploaded files 
  },
  filename: function (req, file, cb) {
    return cb(null, `${Date.now()}-${file.originalname.replace(/ /g, "-")}`);
  },
});


const upload1 = multer({ storage:storage });
const upload2 = multer({ storage:storage});

router.route("/").get(getOrganization);
router.route("/organizer/number").get(getOrganizationNumber);
router.route("/sendEmail").post(sendEmail);
router.route("/verifyOtp").post(verifyOtp);
router.route("/:id").get(getIndvOrganizer).delete(deleteOrganization).patch(updateOrganizerDetails);
router.route("/updateImage/:id").patch(upload1.single('image'),updateOrganizerImages); 
router.route("/followers/:id").get(fetchOrganizerFollowers);
router.route("/register").post(upload2.array('image',2),registerOrganization);//req.files=[{firstIamge},{secondImage},{undefined}]
router.route("/login").post(loginOrganization);

module.exports=router;