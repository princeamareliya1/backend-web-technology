const os = require('os')

console.log("System Running in seconds:",os.uptime())
console.log("System Running in hours:",(os.uptime())/3600)