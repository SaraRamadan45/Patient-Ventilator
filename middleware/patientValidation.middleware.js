const multer=require("multer")
var path=require("path")

let PatientStorage=multer.diskStorage({
    destination :function (req,file,cb){
        cb(null,"uploads/")
    },
    filename: function (req,file ,cb){
        let ext = path.extname(file.originalname)
        cb(null,Date.now() + ext)
    }

})

// let PatientUploads=multer ({
//     storage : PatientStorage,
//     limits : {fileSize :1024 * 1024 * 5},
//     fileFilter : (req,file,cb)=>{
//         if(file.mimetype == "image/png" || file.mimetype == "image/jpg"  || file.mimetype == "image/jpeg"  || file.mimetype == "application/pdf"  
//         || file.mimetype == "application/csv" || file.mimetype == "application/xlsx"){
//             // || file.mimetype == "application/pdf"
//             cb(null,true)
//         }else {
//             cb(null,false)
//         }
//     }
// })
let PatientUploads = multer({
    storage: PatientStorage,
    limits: { fileSize: 1024 * 1024 * 5 },
    fileFilter: (req, file, cb) => {
        const allowedMimeTypes = [
            'image/png',
            'image/jpg',
            'image/jpeg',
            'application/pdf',
            'text/csv', // Correct MIME type for CSV
            'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' // Correct MIME type for XLSX
        ];
        if (allowedMimeTypes.includes(file.mimetype)) {
            cb(null, true);
        } else {
            cb(null, false);
        }
    }
});

module.exports=PatientUploads
 