const express=require("express")
const router=express.Router()
const authController=require("../controllers/auth.controller")
const {newDoctorValidator ,LoginValidator}=require("../middleware/doctorValidation.middleware")
const SendForgetPasswordLink =require("../controllers/DactorPassword.controllers")

router.post("/login",LoginValidator,authController.Login)
router.post("/singup",newDoctorValidator,authController.newDoctor)
 
module.exports = router