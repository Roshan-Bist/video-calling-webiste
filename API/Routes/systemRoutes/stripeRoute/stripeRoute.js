const stripeController=require("../../../Controllers/System/stripeController/stripeController");
const router=require("express").Router();
router.route("/:id").post(stripeController);

module.exports=router;