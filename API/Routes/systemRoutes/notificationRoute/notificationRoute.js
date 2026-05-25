const router = require('express').Router();
const NotificationMember = require('../../../Controllers/System/NotificationController/notificationMemberController');

router.route("/").get(NotificationMember.allnotificationMembers).post(NotificationMember.createNotificationMember);
router.route("/:id").get(NotificationMember.indvNotificationMember);
router.route("/find/:senderId/:recieverId").get(NotificationMember.twoEntityNotificationMember);

module.exports = router;  