const Doctors=require("../models/doctor.models")
const LoggerEvent=require("../services/logger.services")
const logger=LoggerEvent("auth")
const bcrypt=require("bcryptjs")


const userController={
    deleteUser: async (req,res)=>{
        try{
            logger.info(req.params)
            let {id}=req.params
            await Doctors.findByIdAndDelete(id)
            res.send({
                message: "Account Delete "
            })
             
        }
        catch(error){
                logger.error(error.message)
                res.status(500).send({
                    message : error.message
                })
        }
    },
    updateUser:async (req,res)=>{
        try{
            if(req.file){
                var image=`/api/user/${req.file.filename}`
            }
            let user =await Doctors.findByIdAndUpdate(req.user._id,{...req.body,image},{new:true})
            res.send(user)
        }
        catch(error){
            logger.error(error.message)
            res.status(500).send({
                message : error.message
            })
        }
    },

    // updatePassword:async (req,res)=>{
    //     try{
    //        let {newPassword,oldPassword,RePassword}=req.body
    //        let user=await Doctors.findById(req.user._id)
    //        let validPassword=await  bcrypt.compare(oldPassword,user.password)
    //        if(!validPassword){
    //             return res.status(403).send({message:"Invalid Old Password"})
    //        }
    //        user.password=newPassword
    //        await user.save()
    //        res.send({message:"Password Update !!!"})

    //     }
    //     catch(error){
    //         logger.error(error.message)
    //         res.status(500).send({
    //             message : error.message
    //         })
    //     }
    // },


    updatePassword: async (req, res) => {
        try {
            let { newPassword, oldPassword, RePassword } = req.body;
    
            // Check if newPassword, oldPassword, and RePassword are defined
            if (!newPassword || !oldPassword || !RePassword) {
                return res.status(400).send({ message: "All fields are required" });
            }
    
            let user = await Doctors.findById(req.user._id);
    
            // Ensure user exists and has a password
            if (!user || !user.password) {
                return res.status(403).send({ message: "User not found or password not set" });
            }
    
            let validPassword = await bcrypt.compare(oldPassword, user.password);
            if (!validPassword) {
                return res.status(403).send({ message: "Invalid Old Password" });
            }
    
            // Update password only if newPassword matches RePassword
            if (newPassword !== RePassword) {
                return res.status(400).send({ message: "New password and Re-entered password do not match" });
            }
    
            // Update user's password
            user.password = newPassword;
            await user.save();
    
            res.send({ message: "Password Updated Successfully" });
        } catch (error) {
            logger.error(error.message);
            res.status(500).send({ message: error.message });
        }
    },
    
    getUser:async (req,res)=>{
        try{
            let user =await Doctors.findById(req.user._id)
            res.send(user)
        }
        catch(error){
            logger.error(error.message)
            res.status(500).send({
                message : error.message
            })
        }
    },
    
    logout:async (req,res)=>{
        try{
            let user =await Doctors.findById(req.user._id)
            user.tokens=user.tokens.filter((ele)=> ele !== req.token)
            await user.save()
            res.cookie("access_token","",{
            httpOnly:true,
            maxAge:60* 60 * 60 * 24 *2
            })
        }
        catch(error){
            logger.error(error.message)
            res.status(500).send({
                message : error.message
            })
        }
    }

}

module.exports=userController