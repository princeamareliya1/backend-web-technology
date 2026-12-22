const os = require('os')

const cores = os.cpus()

console.log(cores.length)

cores.forEach((core,index)=>{
    console.log(`Core: ${index+1} Model: ${core.model}`)
})

console.log("Network Interfaces:",os.networkInterfaces())