const express=require("express")
const router=express.Router()
const EduArticalControll=require("../controllers/EduArtical.controllers")
const EduArticalMiddleware=require("../middleware/EduArtical.middleware")
const auth=require("../middleware/userValidation.middleware")

router.route("/")
    .post(auth.authentication,EduArticalMiddleware.single("artical"),EduArticalControll.CreateFile)
    .get(auth.authentication,EduArticalControll.getArticals)
    .patch(auth.authentication,EduArticalMiddleware.single("artical"),EduArticalControll.updateEduArticals)
 
router.delete("/:id",auth.authentication,EduArticalControll.deletEduArticals)
router.get("/allEduartical",auth.authentication,EduArticalControll.getAllEduArtical)

module.exports = router