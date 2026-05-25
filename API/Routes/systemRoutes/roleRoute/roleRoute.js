const router = require('express').Router();
const {getAllRoles,getIndvRole,addRole,removeRole,createRole}=require("../../../Controllers/System/roleController/roleController");

router.route("/role").get(getAllRoles).post(createRole);
router.route("/role/:id").get(getIndvRole).patch(addRole).delete(removeRole);

module.exports = router;   