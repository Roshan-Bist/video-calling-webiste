const router=require("express").Router();
const NotificationMessage = require('../../../Controllers/System/NotificationController/notificationController');

router.route("/").get(NotificationMessage.allNotification).post(NotificationMessage.createNotification);
router.route("/:adminId").get(NotificationMessage.getAdminNotification); // /api/V1/notiMessage/:adminId
router.route("/reciever/:recieverId").get(NotificationMessage.getRecieverNotification) // /api/V1/notiMessage/reciever/:recieverId
router.route("/find/:chatId/:senderId").get(NotificationMessage.twoEntityNotificaton); 

module.exports=router;