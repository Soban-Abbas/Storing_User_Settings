const express=require("express");
const appConfig=require('./config/appConfig')
const {settingRoutes} =require("./routes/settingRoutes")
const {globalErrorMiddleware}=require("./middlewares/globalErrorHandlingMiddleware")
const app=express();
const bodyParser = require('body-parser')

app.use(bodyParser.urlencoded())




app.use(settingRoutes)
app.use("/", async(req,res,next)=>{
    res.status(404).json({
        message:"Page not found"
    })
})
app.use(globalErrorMiddleware)
app.listen(appConfig.port,()=>{
    console.log("App is listening on 8080")
})