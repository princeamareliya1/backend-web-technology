const {exec,stdout} = require('child_process')

exec('node -v',(error,stdout)=>{
    if(error){
        console.log(`Error: ${error.message}`)
        return
    }
})

console.log(`Version: ${stdout.trim()}`)