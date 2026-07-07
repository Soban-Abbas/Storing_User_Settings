const fs = require("fs");
const path = require("path");
const setting = require("../models/settingModel")
const database = path.join(__dirname, '../database.json');


exports.getAllSettings=async()=>{
 

    try {
        fs.readFile(database,"utf8",(err,data)=>{
            if(data){
                const alldata=JSON.parse(data)
                return{
                    alldata
                }
            }
        })
    } catch (error) {
        throw error
    }


}