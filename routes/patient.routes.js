const express=require("express")
const router=express.Router()
const PatientController=require("../controllers/patient.controllers")
const patientUpload=require("../middleware/patientValidation.middleware")
const auth=require("../middleware/userValidation.middleware")


router.route("/")
    .post(auth.authentication,patientUpload.single("image"),PatientController.CreatePatient)
    .get(auth.authentication,PatientController.getPatient)
    .patch(auth.authentication,patientUpload.single("image"),PatientController.updatePatient)

// router.delete("/:id",auth.authentication,PatientController.deletePatient)
router.delete("/:id",PatientController.deletePatient)

router.get("/allPatient",auth.adminAuthentization,PatientController.getAllPatient)
module.exports=router