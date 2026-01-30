
let express = require ('express')
let notesmodel = require ('./models/notes.models')
let app = express()
app.use (express.json())
app.post('/notes', async (req,res)=> {
    let {title,description,age} = req.body;
    let note = await notesmodel.create ({
        title,description,age
    })

    res.status (200).json ({
        message : "notes created successfully",
        note
    })
})
module.exports= app