const multer=require("multer")
const path=require("path")

let EduImageStorage=multer.diskStorage({
    destination :function (req,file,cb){
        cb(null,"uploadEduImage/")
    },
    filename: function (req,file ,cb){
        let ext = path.extname(file.originalname)
        cb(null,Date.now() + ext)
    }

})
let EduImageUploads=multer ({
    storage : EduImageStorage,
    limits : {fileSize :1024 * 1024 * 5},
    fileFilter : (req,file,cb)=>{
        if(file.mimetype == "image/png" || file.mimetype == "image/jpg"  || file.mimetype == "image/jpeg"){
            cb(null,true)
        }else {
            cb(null,false)
        }
    }
})
module.exports =EduImageUploads