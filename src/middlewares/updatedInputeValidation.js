const { capitalizeFirstLetter } = require("../functions/capitalizeLetter")


const AcceptedLanguages = ["English", "Urdu", "Hindi", "Chinese"]
const NotificationSettings = ["On", "Off"]

exports.update_inputValidation=async(req,res , next)=>{

    let language = (req.body.language).trim().toLowerCase()
    let notification=(req.body.notification).trim().toLowerCase()


     language =capitalizeFirstLetter(language);
     notifcation = capitalizeFirstLetter(notification);

if(!language && NotificationSettings.includes( notifcation)){
return next()
}

else if(AcceptedLanguages.includes(language) && !notifcation){
    return next()
}

else if( AcceptedLanguages.includes(language) && NotificationSettings.includes(notifcation) ){
    return next()
}


else{
return res.status(422).json({
    message:"Enter Valid Inputs"
})
}

}

