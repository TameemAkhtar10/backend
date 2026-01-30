let mongoose = require ('mongoose')
let notesschemaa = new mongoose.Schema ({
    title:String,
    description: String,
    age: String,
})
let notesmodel = mongoose.model('notes',notesschemaa)
module.exports = notesmodel;
