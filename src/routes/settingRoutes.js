const express=require("express")
const settingController=require("../controllers/settingControllers")
const {validateInput}=require("../middlewares/validateInput")
const { validateUser }=require("../middlewares/validateUser")
const router=express.Router();
router.post('/api/settings',validateInput,settingController.postSetting )
router.get('/api/settings/:userId', validateUser,  settingController.getSetting )

module.exports={
    settingRoutes:router
}


