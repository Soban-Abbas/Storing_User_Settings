const express=require("express");
const appConfig=require('./config/appConfig')
const {settingRoutes} =require("./routes/settingRoutes")
const {globalErrorMiddleware}=require("./middlewares/globalErrorHandlingMiddleware")
const app=express();
const bodyParser = require('body-parser')
app.use(bodyParser.json())

app.use("/", async(req,res,next)=>{


    const reqArrivalTime=new Date().toISOString();
    const method=req.method;
    
    const  originalUrl=req.originalUrl

    res.on("finish",()=>{
        console.log(reqArrivalTime),
        console.log(method),
        console.log(originalUrl)
    })


next()
})




app.use(settingRoutes)
app.use("/", async(req,res,next)=>{
    res.status(404).json({
        error:"Page not found"
    })
})
app.use(globalErrorMiddleware)
app.listen(appConfig.port,()=>{
    console.log("App is listening on 8080")
})