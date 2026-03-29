const Doctors=require("../models/doctor.models")
const LoggerEvent=require("../services/logger.services")
const logger=LoggerEvent("auth")
const bcrypt=require("bcryptjs")
const jwt=require("jsonwebtoken")


const DoctroController={
  ///////////////// SingIn /////////////////////////
    newDoctor:async (req,res)=>{
        try {
          logger.info(req.body)
          let data=req.body
          // let duplicatedEmail= await Doctors.find({ email : data.email  })
          // if( duplicatedEmail ){
          //       return res.status(403).send({
          //           message:"Email Is Already Token !!!!!!!!!"
          //   })
          // }
          let newDoctro=new Doctors(data)
          await newDoctro.save()
          res.status(201).send({
            message:"Account IS Created !!!!!!!!!!!!!!",
            
          })
        }
        catch(error){
                logger.error(error.message)
                res.status(500).send({
                    message : error.message
                })
        }
    },
  ///////////////// Login /////////////////////////

    Login :async(req,res)=>{
      try{
        logger.info(req.body)
        let {email,password}=req.body
        let user=await  Doctors.findOne({email})
        if(! user ){
          return res.status(403).send(
            {
              message:"Invalid Email Or Password !!!!!!!!!!!!!"
            }
          )
        }
        let validPassword=await bcrypt.compare(password,user.password)
        if(!validPassword ){
           return res.status(403).send(
            {
              message:"Invalid Email Or Password !!!!!!!!!!!!!!! "
            }
           )
        }
        let secretKey=process.env.SECRET_KEY
        let token=await jwt.sign({id: user._id},secretKey )
        res.cookie("access_token",`Berear ${token}`,{
          httpOnly:true,
          maxAge:60* 60 * 60 * 24 *2
        })
        // console.log("token ::::::::::::::" +token)
        // console.log(user)
        
        user.tokens.push(token)
        user.save()
        res.send()
        
      }
      catch(error){
        logger.error(error.message)
        res.status(500).send({
            message : error.message
        })
      }
    },
     
    

}
module.exports=DoctroController