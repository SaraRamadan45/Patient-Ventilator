const EduVideo=require("../models/EduVideo.models")
const LoggerEvent=require("../services/logger.services")
const logger=LoggerEvent("EducationVideos")
const fs=require("fs")

const EduVideoController={ 
    CreateVideo:async(req,res)=>{
        try{
            console.log(req.body)
            console.log(req.file)
            const date=new Date().toISOString()
            console.log(date);
            let newvideo=await new EduVideo({...req.body,owner:req.user._id,date})
            if(req.file){
                newvideo.video=`/api/EduVideo/${req.file.filename}`
            }
            await newvideo.save()
             res.send()
        }
        catch(error){
            logger.error(error.message)
            res.status(500).send({
                message : error.message
                
            })
        }
    },
    getVideo:async (req,res)=>{
        try{
            let eduVideo=await EduVideo.find({owner:req.user._id})
             res.send(eduVideo)
        }
        catch(error){
            logger.error(error.message)
            res.status(500).send({
                message : error.message
            })
        }
    },
    updateEduVideo:async (req,res)=>{
        try{
            // console.log(req.file)
             if(req.file){
               let deletePath=req.file.path
               console.log(deletePath);
                fs.unlinkSync(deletePath)
                var videoPath=`/api/EduVideo${req.file.filename}`
             } 
            let eduVideo=await EduVideo.findByIdAndUpdate(req.body._id,{...req.body,video:videoPath},{new:true},)
            console.log(eduVideo);
              res.send()
        }
        catch(error){
            logger.error(error.message)
            res.status(500).send({
                message : error.message
            })
        }
    },
    deletEduVideo:async(req,res)=>{
        try{
            let {id}  = req.params
            await EduVideo.findByIdAndDelete(id)
            res.send()
        }
        catch(error){
            logger.error(error.message)
            res.status(500).send({
                message : error.message
            })
        }
    },
    getAllEduVideo:async (req,res)=>{
        try{
            logger.info(req.user?.title)
            let eduVideo=await EduVideo.find({})
            res.send(eduVideo)
         }
        catch(error){
            logger.error(error.message)
            res.status(500).send({
                message : error.message
            })
        }
    },
}
module.exports = EduVideoController