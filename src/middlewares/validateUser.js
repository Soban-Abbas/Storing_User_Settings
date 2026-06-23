const fs = require("fs")
const path = require("path")

exports.validateUser = async (req, res, next) => {

    const database = path.join(__dirname, '../database.json')

    fs.readFile(database, "utf8", (err, data) => {
        if (err) {
            console.log(err);
            res.status(500).json({
                message: "oop! something went wrong with database"
            })
        }

        else {
            const Allsettings = JSON.parse(data);
            const userId = Number(req.params.userId)
           

            for(let settings of Allsettings){
                if(settings.userId===userId){
                  return  next()
                }else{
                    let error={
                        status:401,
                        message:"User Not exist with this ID"
                    }
                    next(error)
                }
            }

        }
    })



}