const express=require("express")
const router=express.Router()
const userController=require("../controllers/user.controllers")
const user=require("../middleware/userValidation.middleware")

router.route("/:id")
    .delete(user.adminAuthentization,userController.deleteUser)


router.use(user.adminAuthentization)
router.post("/logout",userController.logout)

router.route("/")
    .get(userController.getUser)
    .patch(userController.updateUser)

router.post("/update/password",userController.updatePassword)
module.exports=router