const multer = require("multer");
const path = require("path");
// Configuration for Video Uploads
let videoStorage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, "uploadVideos/");
    },
    filename: function (req, file, cb) {
        let ext = path.extname(file.originalname);
        cb(null, Date.now() + ext);
    }
});

let videoUploads = multer({
    storage: videoStorage,
    limits: { fileSize: 1024 * 1024 * 100 }, // Limit to 100MB, adjust as needed
    fileFilter: (req, file, cb) => {
        const allowedMimeTypes = [
            'video/mp4',
            'video/mpeg',
            'video/quicktime',
            // Add more mime types as needed
        ];
        if (allowedMimeTypes.includes(file.mimetype)) {
            cb(null, true);
        } else {
            cb(null, false);
        }
    }
});

module.exports =  videoUploads ;