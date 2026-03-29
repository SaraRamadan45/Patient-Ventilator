const Doctors=require("../models/doctor.models")
const asynHandler=require("express-async-handler")
const bcrypt=require("bcryptjs")
const { text } = require("express")
const jwt=require("jsonwebtoken")
const nodemailer=require("nodemailer")
 
// @desc    :  Reset Password The Password  
// @router  : /password/forget-password
//@method   : get

// 
module.exports.getForgetPasswordView=asynHandler((req,res)=>{
        res.render('forget-password')
        // res.send("forget")
})
/////////////////////////
module.exports.SendForgetPasswordLink=asynHandler(async(req,res)=>{
    console.log(req.body.email);
    const user=await Doctors.findOne({email:req.body.email})
    // console.log(user.id)
    if(!user){
        return res.status(404).json({message:"user not found "});
    }
    const secret=process.env.SECRET_KEY + user.password;
    const token=jwt.sign({email:user.email ,id:user.id},secret,{
            expiresIn:'10m'
    });
    const link=`http://localhost:5000/password/reset-password/${user._id}/${token}`;
    // console.log(user._id)
    // res.json({message:"click on the link ",resetPasswordlink:link})
    //Send email to user::::::::::::::
    const transporter=nodemailer.createTransport({
        service:"gmail",
        auth:{
            user:process.env.USER_EMAIL,
            pass:process.env.USER_Pass
        }
    });
    const mailOpations={
        from:process.env.USER_EMAIL,
        to:user.email,
        subject:"Reset Password",
        html:`
        <div>
            <h4>Click on the link below to reset your password</h4>
            <p>${link}</p>
        </div>
        `   
    }
    transporter.sendMail(mailOpations,function(error,success){
        if(error){
            console.log(error);
        }else {
            console.log("Email Sent : " + success.response);
        }
    });
    res.render("link-send");

})

// 
        // @desc    : get reset password  view
        // @router  : /password/reset-password/:doctorId/:token
        //@method   : get

// 
module.exports.getResetPasswordView=asynHandler(async(req,res)=>{
    // console.log(req.body.email);
    const user=await Doctors.findById(req.params.userId)

    if(!user){
        return res.status(404).json({message:"user not found "});
    }
    const secret=process.env.SECRET_KEY + user.password;
    
    try {
        jwt.verify(req.params.token,secret)
        res.render('reset-password',{email:user.email})
        // res.send({email:user.email})
        // console.log(req.params.token)
     }
    catch(error){
        console.log(error);
        res.json({message:"Error "})
    }
  })
 
 

 // @desc    :  Reset Password The Password  
// @router  : /password/reset-password/:doctorId/:token
//@method   : Post

// 
// module.exports.resetThePassword=asynHandler(async(req,res)=>{
//     // console.log(req.body.email);
//     const user=await Doctors.findById(req.params.userId)
//     if(!user){
//         return res.status(404).json({message:"user not found "});
//     }
//     const secret=process.env.SECRET_KEY + user.password;
//     try {
//         jwt.verify(req.params.token,secret)
//         const salt=await bcrypt.genSalt(10)
//         req.body.password=await bcrypt.hash(req.body.password,salt);
//         user.password=req.body.password;
//         await user.save();
//         res.render("Success-Password")
//         // res.send("Success-Password")
//      }
//     catch(error){
//         console.log(error);
//         res.json({message:"Error"})
//     }
 
//  }) 

 module.exports.resetThePassword = async (req, res) => {
    const user = await Doctors.findById(req.params.userId);
    if (!user) {
        return res.status(404).json({ message: "User not found." });
    }
    const secret = process.env.SECRET_KEY + user.password;
    try {
        jwt.verify(req.params.token, secret);
        const salt = await bcrypt.genSalt(10);
        req.body.password = await bcrypt.hash(req.body.password, salt);
        user.password = req.body.password; // Updating user's password
        await user.save(); // Saving the updated user object
        res.render("Success-Password");
    } catch (error) {
        console.log(error);
        res.json({ message: "Error occurred while resetting the password." });
    }
}
/////////////////////////
// module.exports.SendForgetPasswordLink=async(req,res)=>{
//      console.log(req.body.email);
//     const user=Doctors.findOne({email:req.body.email})
//     console.log(user._id);
//     if(!user){
//         return res.status(404).json({message:"user not found "});
//     }
//     const secret=process.env.SECRET_KEY + user.password;
//     const token=jwt.sign({email:user.email ,id:user.id},secret,{
//         expiresIn:'10m'
//     });
//     const link=`http://localhost:5000/api/password/reset-password/${user._id}/${token}`;
//     // console.log(user._id)
//     // res.json({message:"click on the link ",resetPasswordlink:link})
//     res.send(link)
// ///////////////////////////////////////////////////////////////////////////
// /// to send email
//     // const transporter=nodemailer.createTransport({
//     //     service:"gmail",
//     //     auth:{
//     //         user:process.env.USER_EMAIL,
//     //         pass:process.env.USER_Pass,
//     //     }
//     // });
//     // const mailOpations={
//     //     from:process.env.USER_EMAIL,
//     //     to:doctor.email,
//     //     subject:"Reset password",
//     //     // text:link
//     //     html:`<div>
//     //             <h4> click on the link to reset your password</h4>
//     //             <p>${link}</p>
//     //     </div>`
//     // }
//     // transporter.sendMail(mailOpations,function(error,success){
//     //     if(error){
//     //         console.log(error);
//     //     }else {
//     //         console.log("Email sent :" + success.response)
//     //     }
//     // });
//     // res.render("link-send")
// }


// 
        // @desc    : get reset password  view
        // @router  : /password/reset-password/:doctorId/:token
        //@method   : get

// 
// module.exports.getResetPasswordView=async(req,res)=>{
//     console.log(req.body.email);
//     const user=Doctors.findById(req.params.userId)
//     if(!user){
//         return res.status(404).json({message:"user not found "});
//     }
//     const secret=process.env.SECRET_KEY + user.password;
//     try {
//         jwt.verify(req.params.token,secret)
//         // res.render('reset-password',{email:doctor.email})
//         res.send({email:user.email})
//         console.log(req.params.token)
//      }
//     catch(error){
//         console.log(error);
//         res.json({message:"Error "})
//     }
//   }
// 
// // @desc    :  Reset Password The Password  
// // @router  : /password/reset-password/:doctorId/:token
// //@method   : post

// // 
// module.exports.resetThePassword=async(req,res)=>{
//     // console.log(req.body.email);
//     const user=await Doctors.findById(req.params.userId)
//     if(!user){
//         return res.status(404).json({message:"user not found "});
//     }
//     const secret=process.env.SECRET_KEY + user.password;
//     try {
//         jwt.verify(req.params.token,secret)
//         const salt=await bcrypt.genSalt(10)
//         req.body.password=await bcrypt.hash(req.body.password,salt);
//         user.password=req.body.password;
//         await user.save();
//         // res.render("Success-Password")
//         res.send("Success-Password")
//      }
//     catch(error){
//         console.log(error);
//         res.json({message:"Error"})
//     }
 
//  }
