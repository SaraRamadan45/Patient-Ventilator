const multer=require("multer")
const path=require("path")

let EduArticalStorage=multer.diskStorage({
    destination :function (req,file,cb){
        cb(null,"uploadEduArtical/")
    },
    filename: function (req,file ,cb){
        let ext = path.extname(file.originalname)
        cb(null,Date.now() + ext)
    }

})
let EduArticalUploads = multer({
    storage: EduArticalStorage,
    limits: { fileSize: 1024 * 1024 * 5 },
    fileFilter: (req, file, cb) => {
        const allowedMimeTypes = [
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

 
module.exports =EduArticalUploads