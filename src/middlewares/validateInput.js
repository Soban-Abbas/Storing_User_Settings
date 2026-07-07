const { capitalizeFirstLetter } = require("../functions/capitalizeLetter")


const AcceptedLanguages = ["English", "Urdu", "Hindi", "Chinese"]
const NotificationSettings = ["On", "Off"]
exports.validateInput = async(req, res, next) => {
    let language = req.body.language.trim();
    let notification = req.body.notification.trim()

    console.log(language, notification)
    if (!language || !notification) {
        let err = {
            message: "Enter Valid Language or Notification Settings",
            status: 422
        }
      return  next(err);
    }
    language = capitalizeFirstLetter((language).toLowerCase());
    notification = capitalizeFirstLetter((notification).toLowerCase())
    if(!AcceptedLanguages.includes(language) || !NotificationSettings.includes(notification)){
        let err={
            message:"Enter Valid Language or Notification Settings",
            status:422
        }
      return  next(err)
    }
    next()
}