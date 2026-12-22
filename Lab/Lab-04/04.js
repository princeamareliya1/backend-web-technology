const path = require('path')

let inputPath1 = "c://users/arjun"; 
let inputPath2 = "/users/arjun"; 
let inputPath3 = "users/arjun"; 

console.log(inputPath1,"is Abdolute:",path.isAbsolute(inputPath1))
console.log(inputPath2,"is Abdolute:",path.isAbsolute(inputPath2))
console.log(inputPath3,"is Abdolute:",path.isAbsolute(inputPath3))