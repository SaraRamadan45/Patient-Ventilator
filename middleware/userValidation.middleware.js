const Doctor = require("../models/doctor.models")
const {newDoctorschema,LoginSchema}=require("../services/doctorValidat.services")
const LoggerEvent=require("../services/logger.services")
const logger=LoggerEvent("Patients")
const jwt=require("jsonwebtoken")


const authentication=async (req,res,next)=>{
    try {
      
        if(! req.cookies){
            return res.status(401).send({
                message:"Unauthorized Patient "
            })
        }
        let token = req?.cookies?.access_token?.split(" ")[1]
        // console.log(token)
        let secretKey=process.env.SECRET_KEY
        let valid=await jwt.verify(token,secretKey)
        if(!valid){
            return res.status(401).send({
                message:"Unauthorized Patient "
            })
        }
                // console.log(valid)

        let user=await Doctor.findById(valid.id)
        console.log(user)
        if(!user){
            return res.status(401).send({
                message:"Unauthorized Patient "
            })
        }
        if(!user.tokens.includes(token)){
            return res.status(401).send({
                message:"Unauthorized Patient "
            })
        }
        delete user.token
        delete user.password
        req.user=user
        req.token=token
        next()
    }
    catch(error){
        logger.error(error.message)
        return res.status(401).send({
            message :error.message
        })
    }
}
const adminAuthentization=async (req,res,next)=>{
    try{
        authentication(req,res,()=>{
            if(!req.user.isAdime){
                return res.status(403).send({
                    // message:"Unauthorized Adime "
                })
            }else {
                next()
            }
        })
    }
    catch(error){
        logger.error(error.message)
        return res.status(500).send({
            message :error.message
        })
    }
}
module.exports ={
    authentication,
    adminAuthentization,
}