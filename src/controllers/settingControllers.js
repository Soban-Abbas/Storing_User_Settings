exports.postSetting = async (req, res, next) => {
    console.log("hello")
    console.log(req.body.language)
    console.log(req.body.notification)

    res.json({

        langauge: req.body.language,
        notification: req.body.notification

    })
}