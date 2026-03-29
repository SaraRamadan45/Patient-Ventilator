const {newDoctorschema,LoginSchema}=require("../services/doctorValidat.services")
const LoggerEvent=require("../services/logger.services")
const logger=LoggerEvent("Doctors")

/////////////////////// Doctor Validation Sing in///////////////////////////
function newDoctorValidator(req,res,next){
   try {
        let {error} =newDoctorschema.validate(req.body)
        if(error){
            let ErrMeg=error.details[0].message
            logger.warn(ErrMeg)
            return res.status(403).send(
                {
                    message:ErrMeg
                }
             )
        }
        
         next()
   }
   catch(error){
        logger.error(error.message)
        return res.status(401).send({
            message :error.message
        })
   }
}
/////////////////////// Doctor Validation Login///////////////////////////
function LoginValidator(req,res,next){
    try {
         let {error} =LoginSchema.validate(req.body)
         if(error){
             let ErrMeg=error.details[0].message
             logger.warn(ErrMeg)
             return res.status(403).send(
                 {
                     message:ErrMeg
                 }
              )
         }
         
          next()
    }
    catch(error){
         logger.error(error.message)
         return res.status(500).send({
             message :error.message
         })
    }
 }
module.exports={
    newDoctorValidator,
    LoginValidator,
}