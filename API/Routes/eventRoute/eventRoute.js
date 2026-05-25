const router=require("express").Router();
const multer=require("multer");

const {getEvents,getIndvEvent,postEvents,updateEventData,deleteEvents,getPendingEvents,getCompletedEvents,getCancelledEvents, getEventsByOrganizerId,getIndvEventAdmin,updateMainImage,updateBanners,getEventNumber} = require("../../Controllers/Event/eventController/eventController");
const {getEventsAsCategories,getCategoryNumber}=require("../../Controllers/Event/eventController/categories");

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    return cb(null, '../public/events/');
  },
  filename: function (req, file, cb) {
    return cb(null, `${Date.now()}-${file.originalname.replace(/ /g, "-")}`);
  },
});


const upload = multer({ storage:storage });
const mainImageUpload=multer({storage:storage});
const bannerUpload=multer({storage:storage});


router.route("/").get(getEvents).post(upload.any(),postEvents);
router.route("/category").get(getEventsAsCategories); 
router.route("/category/number").get(getCategoryNumber);
router.route("/number").get(getEventNumber);//api/V1/events/number
router.route("/status/pending").get(getPendingEvents);
router.route("/status/completed").get(getCompletedEvents); 
router.route("/status/cancelled").get(getCancelledEvents);
router.route("/banner/:id").patch(bannerUpload.array('banner'),updateBanners);


router.route("/:id").get(getIndvEvent).patch(updateEventData).delete(deleteEvents);
router.route("/mainImage/:id").patch(mainImageUpload.single("mainImage"),updateMainImage);


router.route("/organizerEvent/:id").get(getEventsByOrganizerId);
router.route("/admin/organizerEvent/:id").get(getIndvEventAdmin);


module.exports=router;