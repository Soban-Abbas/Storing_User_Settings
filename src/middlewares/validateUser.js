const fs=require("fs")
const path=require("path")

exports.validateUser=async(req,res, next)=>{

    const database=path.join(__dirname,'../database.json')

   return console.log(database);



}