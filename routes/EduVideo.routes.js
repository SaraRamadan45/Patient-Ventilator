const express=require("express")
const router=express.Router()
const EduVideoControll=require("../controllers/EduVideo.controller")
// const EduArticalMiddleware=require("../middleware/EduArtical.middleware")
const EduVideoMiddleware=require("../middleware/EduVideo.middleware")
const auth=require("../middleware/userValidation.middleware")

router.route("/")
    .post(auth.authentication,EduVideoMiddleware.single("video"),EduVideoControll.CreateVideo)
    .get(auth.authentication,EduVideoControll.getVideo)
    .patch(auth.authentication,EduVideoMiddleware.single("video"),EduVideoControll.updateEduVideo)
 
router.delete("/:id",auth.authentication,EduVideoControll.deletEduVideo)
router.get("/allEduVideo",auth.authentication,EduVideoControll.getAllEduVideo)

module.exports = router