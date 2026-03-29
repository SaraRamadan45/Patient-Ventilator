const EduImage=require("../models/EduImage.models")
const LoggerEvent=require("../services/logger.services")
const logger=LoggerEvent("EduImage")
const fs=require("fs")

const EduImageController={
    CreateImage:async(req,res)=>{
        try{
            console.log(req.user)
            // console.log(req.file)
            const date=new Date().toISOString()
            let newImage=await new EduImage({...req.body,owner:req.user._id,date})
            if(req.file){
                newImage.image=`/api/eduImage/${req.file.filename}`
            }
            await newImage.save()
            res.send()
        }
        catch(error){
            logger.error(error.message)
            res.status(500).send({
                message : error.message
                
            })
        }
    },
    getImages:async (req,res)=>{
        try{
            let Eduimages=await EduImage.find({owner:req.user._id})
             res.send(Eduimages)
        }
        catch(error){
            logger.error(error.message)
            res.status(500).send({
                message : error.message
            })
        }
    },

    updateEduImage:async (req,res)=>{
        try{
            console.log(req.file)
            if(req.file){
                let eduImage=await EduImage.findById(req.body._id)
                console.log(eduImage)
                if(req.body){
                    let imageName=eduImage.image?.split("/")[3]
                    // console.log(imageName)
                    let deletePath=`./uploads/${imageName}`
                    // let deletePath=req.file.path
                    // console.log(deletePath)
                    fs.unlinkSync(deletePath)
                    var imagePath=`/api/EduImage/${req.file.filename}`
                }
                // let deletePath=req.file.path
                // // console.log(deletePath)
                // fs.unlinkSync(deletePath)
                // var imagePath=`/api/Patient/${req.file.filename}`
                // console.log(imagePath)
                
            }
            await EduImage.findByIdAndUpdate(req.body._id,{...req.body,image:imagePath},{new:true})
            
             res.send()
        }
        catch(error){
            logger.error(error.message)
            res.status(500).send({
                message : error.message
            })
        }
    },
    deletEduImages:async(req,res)=>{
        try{
            let {id}  = req.params
            await EduImage.findByIdAndDelete(id)
            res.send()
        }
        catch(error){
            logger.error(error.message)
            res.status(500).send({
                message : error.message
            })
        }
    },
    getAllEduImage:async (req,res)=>{
        try{
            logger.info(req.user?.title) 
            // .populate("owner")
            let eduImage=await EduImage.find({}) 
            res.send(eduImage)
         }
        catch(error){
            logger.error(error.message)
            res.status(500).send({
                message : error.message
            })
        }
    },
}
module.exports = EduImageController