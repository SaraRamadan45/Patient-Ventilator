const EduArtical=require("../models/EduArticals.models")
const LoggerEvent=require("../services/logger.services")
const logger=LoggerEvent("EducationArticals")
const fs=require("fs")

const EduArticalController={
    CreateFile:async(req,res)=>{
        try{
            console.log(req.body)
            console.log(req.file)
            const date=new Date().toISOString()
            console.log(date);
            let newArtical=await new EduArtical({...req.body,owner:req.user._id,date})
            if(req.file){
                newArtical.artical=`/api/EduArtical/${req.file.filename}`
            }
            await newArtical.save()
             res.send()
        }
        catch(error){
            logger.error(error.message)
            res.status(500).send({
                message : error.message
                
            })
        }
    },
    getArticals:async (req,res)=>{
        try{
            let eduFile=await EduArtical.find({owner:req.user._id})
             res.send(eduFile)
        }
        catch(error){
            logger.error(error.message)
            res.status(500).send({
                message : error.message
            })
        }
    },

    updateEduArticals:async (req,res)=>{
        try{
            // console.log(req.file)
             if(req.file){
               let deletePath=req.file.path
               console.log(deletePath);
                fs.unlinkSync(deletePath)
                var articalPath=`/api/EduArtical/${req.file.filename}`
             } 
            let eduFile=await EduArtical.findByIdAndUpdate(req.body._id,{...req.body,artical:articalPath},{new:true},)
            console.log(eduFile);
              res.send()
        }
        catch(error){
            logger.error(error.message)
            res.status(500).send({
                message : error.message
            })
        }
    },
    deletEduArticals:async(req,res)=>{
        try{
            let {id}  = req.params
            await EduArtical.findByIdAndDelete(id)
            res.send()
        }
        catch(error){
            logger.error(error.message)
            res.status(500).send({
                message : error.message
            })
        }
    },
    getAllEduArtical:async (req,res)=>{
        try{
            logger.info(req.user?.title)
            let eduArtical=await EduArtical.find({}).populate("owner")
            res.send(eduArtical)
         }
        catch(error){
            logger.error(error.message)
            res.status(500).send({
                message : error.message
            })
        }
    },
}
module.exports = EduArticalController