require('dotenv').config()
module.exports={
    port:process.env.port || 8080,
    host:process.env.host,
    projectName: process.env.projectName,
    environment: process.env.environment
}