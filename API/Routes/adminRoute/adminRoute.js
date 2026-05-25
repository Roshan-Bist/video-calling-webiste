const router=require("express").Router();
const multer=require("multer");

const {registerAdmin,loginAdmin,updateAdminDetails,updateAdminImages, getIndvAdmin}=require("../../Controllers/Admin/adminController/adminController");
const revenueController=require("../../Controllers/Admin/adminController/revenueReportController/revenueReportController");
const mailSender=require("../../Controllers/Admin/BulkMailFromSuperAdmin/BulkMailFromSuperAdmin");


const storage = multer.diskStorage({
    destination: function (req, file, cb) {
      return cb(null, '../public/AdminProfile/'); // Destination folder for uploaded files 
    },
    filename: function (req, file, cb) {
      return cb(null, `${Date.now()}-${file.originalname.replace(/ /g, "-")}`);
    },
  });
  
  
  const upload1 = multer({ storage:storage });
  const upload2 = multer({ storage:storage});

router.route("/register").post(upload2.array('image',2),registerAdmin);
router.route("/login").post(loginAdmin);
router.route("/updateImage/:id").patch(upload1.single('image'),updateAdminImages);
router.route("/:id").get(getIndvAdmin).patch(updateAdminDetails);
router.route("/bulkmail").post(mailSender);
router.route("/revenue").post(revenueController);

module.exports=router;   