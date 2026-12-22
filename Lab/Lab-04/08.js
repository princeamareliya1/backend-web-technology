const os  = require('os')

const user = os.userInfo()

console.log("Name:",user.username)
console.log("Id:",user.uid)
console.log("Group Id:",user.gid)
console.log("Home Directory:",user.homedir)
console.log("Shell:",user.shell)