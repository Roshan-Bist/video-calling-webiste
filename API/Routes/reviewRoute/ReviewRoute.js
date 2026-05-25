const router=require("express").Router();

const {createReview,getReviews,updateReview,deleteReview,GetReviewOfOrganizerEvents,totalReviews} = require('../../Controllers/System/reviewController/ReviewController');

router.route("/create-review").post(createReview);
router.route("/review/number").get(totalReviews);
router.route('/All-review').get(getReviews);
router.route('/update-review/:id').patch(updateReview);
router.route('/delete-review/:id').delete(deleteReview);
router.route('/OrganizerEventReviews/:id').get(GetReviewOfOrganizerEvents);
 
module.exports = router;