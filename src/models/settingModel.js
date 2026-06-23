class setting {
    
    constructor(userId, language, enableNotification) {
    this.userId=userId
        this.language = language;
        this.enableNotification = enableNotification;
        this.createdAt = new Date();
        this.updatedAt = new Date();

    }
}

module.exports = setting