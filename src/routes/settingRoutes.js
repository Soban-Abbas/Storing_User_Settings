const express=require("express")
const settingController=require("../controllers/settingControllers")
const {validateInput}=require("../middlewares/validateInput")
const router=express.Router();
router.post('/api/setting',validateInput,settingController.postSetting )

module.exports={
    settingRoutes:router
}


