const express=require("express")
const settingController=require("../controllers/settingControllers")
const {validateInput}=require("../middlewares/validateInput")
const { validateUser }=require("../middlewares/validateUser")
const { update_inputValidation }=require("../middlewares/updatedInputeValidation")
const router=express.Router();
router.post('/api/settings',validateInput,settingController.postSetting )
router.get('/api/settings/:userId', validateUser,  settingController.getSetting )
router.delete('/api/settings/:userId', validateUser,settingController.deleteSetting)
router.put('/api/settings/:userId', validateUser,update_inputValidation, settingController.updateSetting)

module.exports={
    settingRoutes:router
}


