const Patient=require("../models/patient.models")
const LoggerEvent=require("../services/logger.services")
const logger=LoggerEvent("patient")
const fs=require("fs")
const PatientController = {
    CreatePatient : async (req,res)=>{
        try {
            console.log(req. body)
            console.log(req.file)
            const date=new Date().toISOString()
            // const date=format(new Date(2014, 1, 11), "yyyy-MM-dd");

            let newPatient=new Patient({...req.body,owner:req.user._id,date})
            console.log(date)
            if(req.file){
                newPatient.image=`/api/Patient/${req.file.filename}`
            }
            await newPatient.save()
            res.send()
        }
        catch(error){
            logger.error(error.message)
            res.status(500).send({
                message : error.message
                
            })
        }
    },

    getPatient:async (req,res)=>{
        try{
            let patients=await Patient.find({owner:req.user._id})
             
            res.send(patients)
            // let Eduimages=await EduImage.find({owner:req.user._id})
            // res.send(Eduimages)
        }
        catch(error){
            logger.error(error.message)
            res.status(500).send({
                message : error.message
            })
        }
    },

    updatePatient:async (req,res)=>{
        try{
            // console.log(req.file)
            if(req.file){
                let patient=await Patient.findById(req.body._id)
                console.log(patient)
                if(req.body){
                    let imageName=patient.image?.split("/")[3]
                    // console.log(imageName)
                    let deletePath=`./uploads/${imageName}`
                    // let deletePath=req.file.path
                    // console.log(deletePath)
                    fs.unlinkSync(deletePath)
                    var imagePath=`/api/Patient/${req.file.filename}`
                }
                // let deletePath=req.file.path
                // // console.log(deletePath)
                // fs.unlinkSync(deletePath)
                // var imagePath=`/api/Patient/${req.file.filename}`
                // console.log(imagePath)
                
            }
            await Patient.findByIdAndUpdate(req.body._id,{...req.body,image:imagePath},{new:true})
            
             res.send()
        }
        catch(error){
            logger.error(error.message)
            res.status(500).send({
                message : error.message
            })
        }
    },
    
   
    
    deletePatient:async(req,res)=>{
        try{
            let {id}=req.params
            await Patient.findByIdAndDelete(id)
            res.send()
        }
        catch(error){
            logger.error(error.message)
            res.status(500).send({
                message : error.message
            })
        }
    },
    getAllPatient:async (req,res)=>{
        try{
            logger.info(req.user?.firstName)
            let patient=await Patient.find({}).populate("owner")
            res.send(patient)
         }
        catch(error){
            logger.error(error.message)
            res.status(500).send({
                message : error.message
            })
        }
    },


}
module.exports=PatientController