class setting {
    
    constructor(userId, language, notification) {
    this.userId=userId
        this.language = language;
        this.notification = notification;
        this.createdAt = new Date();
        this.updatedAt = new Date();

    }
}

module.exports = setting