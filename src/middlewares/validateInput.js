const { capitalizeFirstLetter } = require("../functions/capitalizeLetter")


const AcceptedLanguages = ["English", "Urdu", "Hindi", "Chinese"]
const NotificationSettings = ["On", "Off"]
exports.validateInput = async(req, res, next) => {
    let language = req.body.language;
    let notifcation = req.body.notification
    if (!language || !notifcation) {
        let err = {
            message: "Enter Valid Language or Notification Settings",
            status: 422
        }
      return  next(err);
    }
    language = capitalizeFirstLetter((req.body.language).toLowerCase());
    notifcation = capitalizeFirstLetter((req.body.notification).toLowerCase())
    if(!AcceptedLanguages.includes(language)){
        let err={
            message:"Language Not Supported",
            status:422
        }
      return  next(err)
    }
    if (!NotificationSettings.includes(notifcation)) {
        let err = {
            message: "Notification Should  Only be On Or Off",
            status: 422
        }
      return  next(err)
    }
    next()
}