const express=require("express")
const router=express.Router()
const {getForgetPasswordView,SendForgetPasswordLink ,getResetPasswordView,resetThePassword } =require("../controllers/DactorPassword.controllers")

// /password/forget-password
router.route("/forget-password").get(getForgetPasswordView)
    .post(SendForgetPasswordLink)

 

// router.post("/foreget-password",SendForgetPasswordLink)
    // .post(SendForgetPasswordLink)


// password/reset-password/:userId/:token
router
    .route("/reset-password/:userId/:token")
    .get(getResetPasswordView)
    .post(resetThePassword)
    
module.exports=router