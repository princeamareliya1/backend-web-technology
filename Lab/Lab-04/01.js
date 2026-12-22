const path = require('path')

const fullpath = __filename
console.log("Directory Name:",__dirname)
console.log("File Name:",path.basename(fullpath))
console.log("File Extension:",path.extname(fullpath))
console.log("Full path:",fullpath)