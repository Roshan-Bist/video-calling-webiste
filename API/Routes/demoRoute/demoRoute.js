const router=require("express").Router();

const {demoAdder}=require("../../Controllers/DemoControllers/demoController");
router.route("/").post(demoAdder);
module.exports=router;
