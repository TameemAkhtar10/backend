let mongoose = require('mongoose')
let connectedtodb = async ()=> {
    await mongoose.connect(process.env.NOTES_URI)
    console.log('database connected succesfully');
    
}
module.exports = connectedtodb