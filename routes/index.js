const express=require("express")
const router=express.Router()

const authRouter=require("./auth.routers")
const userRouter=require("./user.routers")
const patientRouter=require("./patient.routes")
const EduImageRouter=require("./EduImage.routes")
const EduFileRouter=require("./EduArtical.router")
const EduVideoRouter=require("./EduVideo.routes")
// const password=require("./password.router")
 // router.use("/auth",authentication,authRouter)


router.use("/auth",authRouter)
router.use("/user",userRouter)
router.use("/patient",patientRouter)
router.use("/eduImage",EduImageRouter)
router.use("/eduArtical",EduFileRouter)
router.use("/eduVideo",EduVideoRouter)

// router.use("/password",password)
module.exports=router


// To SingIn  ==>  http://localhost:5000/api/auth/singup
// To Login   ==>  http://localhost:5000/api/auth/login
/////////////////////////////////////////////
// Forget_Password :
// forget-password  ==> http://localhost:5000/password/forget-password
// getResetPasswordView  ==> http://localhost:5000/password/forget-password
// reset-password  ==>   http://localhost:5000/password/reset-password/(token)  ==> token 
 /////////////////////////////////////////////
// To Delete Doctor ==> http://localhost:5000/api/user/662ba0b23f52c5bc8eb7e870  ==> Admine
// To Get Data of Admine ==> http://localhost:5000/api/user/   ==> Admine
//  To Logout==> http://localhost:5000/api/user/logout
// To UpdataPassword ==> http://localhost:5000/api/user/update/password
// ///////////////////////////////////////////
// To Add Patient

// To Add Patient ==>  	http://localhost:5000/api/patient/
// To Get Patient ==>      http://localhost:5000/api/patient/
// To Updata Patient ==> http://localhost:5000/api/patient/
// To Delete Patient ==> http://localhost:5000/api/patient/662ba5504381807a7dfdaefb
// To Get All Patient ==>  http://localhost:5000/api/patient/allPatient   ==> Admine 

// //////////////////////////////////////////////////////////////////

// Upload Image :
// To Add Artical ==> http://localhost:5000/api/eduImage/
// To Get Artical ==> http://localhost:5000/api/eduImage/
// To Updata Artical ==> 
// To Delete Patient ==> http://localhost:5000/api/eduImage/662bb8545f7ef15c4ea93b6a
// To Get All Artical ==> http://localhost:5000/api/eduImage/allEduImages    ==> Admine
////////////////////////////////////////////////////////////////////
// Upload video : 
// To Add Artical ==> http://localhost:5000/api/eduVideo/
// To Get Artical ==> http://localhost:5000/api/eduVideo/
// To Delete Artical ==> http://localhost:5000/api/eduVideo/662bbc203eaa998c0e05cb48
// To Get All Artical ==>   http://localhost:5000/api/eduVideo/allEduVideo  ==> Admine
/////////////////////////////////////////////////
// Upload Artical :
// To Add Artical ==>  http://localhost:5000/api/eduArtical
// To Get Artical ==> http://localhost:5000/api/eduArtical
// To Updata Artical ==> http://localhost:5000/api/eduArtical
// To Delete Patient ==> http://localhost:5000/api/eduArtical/662bb6c8d4f7140c1381ef7c
// To Get All Artical ==> http://localhost:5000/api/eduArtical/allEduartical  ==> Admine 

 