const setting = require("../models/settingModel")
const fs = require("fs");
const path = require("path");

const database = path.join(__dirname, '../database.json');
exports.postSetting = async (req, res, next) => {
    try {


        const language=req.body.language.trim()
        const notification=req.body.notification.trim()
        console.log(database);

        fs.readFile(database, 'utf-8', (err, data) => {
            if (data) {
                const allUsersdata = JSON.parse(data);
                console.log(allUsersdata)

                let newuserId = allUsersdata.length
                newuserId = allUsersdata[newuserId - 1].userId + 1

                let createNewSetting = new setting(newuserId, language, notification)

                allUsersdata.push(createNewSetting);

                fs.writeFile(database, JSON.stringify(allUsersdata), (err) => {
                    if (!err) {
                        res.status(201).json({
                            message: "New Setting Saved Successfully",
                            data: {
                                ...createNewSetting
                            }
                        })
                    }
                })


            }
            else {

                let userId = 1;
                const usersetting = new setting(userId, language, notification)

                let allUsersSetting = []
                allUsersSetting.push(usersetting)

                fs.writeFile(database, JSON.stringify(allUsersSetting), (err) => {
                    if (err) {
                        err.message = "File not writen due to some server issue"
                        next(err)
                    } else {
                        res.status(201).json({
                            message: "setting saved Successfully",
                            data: {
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

exports.getSetting = async (req, res, next) => {
    console.log(req.params.userId)
    try {


        fs.readFile(database, 'utf8', (err, data) => {
            if (data) {
                const AllSettings = JSON.parse(data);
                const userId = Number(req.params.userId);
                for (let settings of AllSettings) {
                    if (settings.userId === userId) {
                        res.status(200).json({
                            message: "settings fetch successfully",
                            data: {
                                userid: settings.userId,
                                Language: settings.language,
                                notification: settings.notification,
                                createdAt: settings.createdAt,
                                updatedAt: settings.updatedAt
                            }
                        })
                    }
                }
            }
        })



    } catch (error) {
        next(error)
    }


}
exports.deleteSetting = (req, res, next) => {
    try {


        fs.readFile(database, 'utf8', (err, data) => {
            if (data) {
                const AllSettings = JSON.parse(data);
                const userId = Number(req.params.userId);
                for (let settings of AllSettings) {
                    if (settings.userId === userId) {
                        let removeAtindex = AllSettings.indexOf(settings)

                        AllSettings.splice(removeAtindex, 1);

                        fs.writeFile(database, JSON.stringify(AllSettings), (err) => {
                            if (!err) {

                                res.status(200).json({
                                    message: "Setting removed Successfully"
                                })
                            }
                        })



                    }
                }
            }
        })



    } catch (error) {
        next(error)
    }




}

exports.updateSetting = async (req, res, next) => {
    console.log("hello")
    try {

        fs.readFile(database, "utf8", (err, data) => {
            if (data) {
                let WholeData = JSON.parse(data);
                let userData = WholeData.find((setting) => {
                    return setting.userId === Number(req.params.userId)
                })

                let userDataIndex = WholeData.findIndex((setting) => {
                    return setting.userId === Number(req.params.userId)
                })

                let updateUserData = {
                    userId: userData.userId,
                    language: req.body.language || userData.language,
                    notification: req.body.notification || userData.notification,
                    createdAt: userData.createdAt,
                    updatedAt: new Date()
                }

                WholeData.splice(userDataIndex, 1, updateUserData)
                fs.writeFile(database, JSON.stringify(WholeData), (err) => {
                    if (!err) {
                        res.status(200).json({
                            message: "Setting Updated Successfully"
                        })
                    }
                })


            }


        })





    } catch (error) {
        next(error)
    }
}