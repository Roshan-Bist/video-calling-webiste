const router=require("express").Router();
const {registerUser,loginUser,getUsers,getIndvUser,updateUser,deleteUser,getUserNumber}=require("../../Controllers/User/userController/userController");

router.route("/").get(getUsers); //api/v1/users 
router.route("/number").get(getUserNumber); //api/V1/users/number
router.route("/:id").get(getIndvUser).patch(updateUser).delete(deleteUser); //api/V1/users/:id
router.route("/register").post(registerUser);
router.route("/login").post(loginUser);


module.exports = router;
