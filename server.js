let app = require ('./src/app')
require ('dotenv').config()
let mongoose = require('mongoose')
let connectedtodb = require ('./src/config/database')
connectedtodb()



app.listen(3000,()=> {
    console.log('server is running on port 3000');
    
})