const setting = require("../models/settingModel")
const fs = require("fs");
const path = require("path");
exports.postSetting = async (req, res, next) => {
    try {
        const database = path.join(__dirname, '../database.json');
        console.log(database);

        fs.readFile(database, 'utf-8', (err, data) => {
            if (data) {
                const allUsersdata = JSON.parse(data);
                console.log(allUsersdata)

                let newuserId = allUsersdata.length + 1

                let createNewSetting = new setting(newuserId, req.body.language, req.body.notification)

                allUsersdata.push(createNewSetting);

                fs.writeFile(database, JSON.stringify(allUsersdata), (err) => {
                    if (!err) {
                        res.status(200).json({
                            message: "New Setting Saved Successfully",
                            data:{
                                ...createNewSetting
                            }
                        })
                    }
                })


            }
            else {

                let userId = 1;
                const usersetting = new setting(userId, req.body.language, req.body.notification)

                let allUsersSetting = []
                allUsersSetting.push(usersetting)

                fs.writeFile(database, JSON.stringify(allUsersSetting), (err) => {
                    if (err) {
                        err.message = "File not writen due to some server issue"
                        next(err)
                    } else {
                        res.status(200).json({
                            message: "setting saved Successfully",
                            data:{
                                ...usersetting
                            }
                        })
                    }
                })

            }

        })

    } catch (error) {
        next(error)
    }
}

exports.getSetting=async(req,res,next)=>{

}
