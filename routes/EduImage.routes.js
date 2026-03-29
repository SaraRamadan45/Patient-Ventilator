const express=require("express")
const router=express.Router()
const EduImageController=require("../controllers/EduImages.controllers")
const EduImageUploads=require("../middleware/EduImage.middleware")
const auth=require("../middleware/userValidation.middleware")
router.route("/")
    .post(auth.authentication,EduImageUploads.single("image"),EduImageController.CreateImage)
    .get(auth.authentication,EduImageController.getImages)
    .patch(auth.authentication,EduImageUploads.single("image"),EduImageController.updateEduImage)

router.delete("/:id",auth.authentication,EduImageController.deletEduImages)
router.get("/allEduImages",auth.authentication,EduImageController.getAllEduImage)

module.exports = router