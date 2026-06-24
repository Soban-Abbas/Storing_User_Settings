const { capitalizeFirstLetter } = require("../functions/capitalizeLetter")


const AcceptedLanguages = ["English", "Urdu", "Hindi", "Chinese"]
const NotificationSettings = ["On", "Off"]

exports.update_inputValidation=async(req,res , next)=>{
    let language =capitalizeFirstLetter((req.body.language).toLowerCase());
    let notifcation = capitalizeFirstLetter((req.body.notification).toLowerCase());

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
res.status(422).json({
    message:"Enter Valid Inputs"
})
}

}

