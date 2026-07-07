const fs = require("fs")
const path = require("path")

exports.validateUser = async (req, res, next) => {

    const database = path.join(__dirname, '../database.json')


    try {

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


                let isUserExist = Allsettings.find((setting) => {
                    return setting.userId === userId
                })
                 
                if (isUserExist) {
                     next()
                     return
                } else {
                    let error = {
                        status: 401,
                        error: "User Not exist with this ID"
                    }
                    next(error)
                }
            }
        })


    } catch (error) {
        next(error)
    }




}