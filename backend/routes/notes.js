const express = require('express');
const router = express.Router();
const fetchuser = require('../middleware/fetchuser');
const Notes = require('../models/Notes');
const { body, validationResult } = require('express-validator');


// Route 1: Fetch all the notes
router.get('/fetchallnotes', fetchuser, async (req, res) => {
    try {
        const notes = await Notes.find({ user: req.user.id });
        res.json(notes);
    } catch (error) {
        console.log(error);
        res.status(500).send("Internal Server Error");

    }

});
// Route 2: Add new notes
router.post('/addnote', fetchuser, [
    body('title', 'Enter a valid Title').isLength({ min: 3 }),
    body('description', 'Enter a valid description').isLength({ min: 5 })
], async (req, res) => {

    try {
        const { title, description, tag } = req.body;

        const errors = validationResult(req);

        if (!errors.isEmpty()) {
            return res.status(400).json({
                errors: errors.array()
            });
        }

        const note = new Notes({
            title,
            description,
            tag,
            user: req.user.id
        });

        const savedNote = await note.save();

        res.json(savedNote);

    } catch (error) {
        console.log(error.message);
        res.status(500).send("Internal Server Error");
    }
    console.log(Notes);
});
// Route 3:Update the note
router.put('/updatenote/:id', fetchuser, async (req, res) => {
    const{title,description,tag}=req.body;
    //creating the newnote object
    const newnote = {};
    if(title){newnote.title=title};
    if(description){newnote.description=description};
    if(title){newnote.tag=tag};
    let note = await Notes.findById(req.params.id)
    if(!note){return res.status(404).send("Not found")}

    if(note.user.toString() != req.user.id)
    {
        return res.status(401).send("Not allowed ");
    }
    note = await Notes.findByIdAndUpdate(req.params.id,{$set: newnote},{new:true})
    res.json(note);

   
});
// Route 34:Deleting the note
router.delete('/deletenote/:id', fetchuser, async (req, res) => {
    let note = await Notes.findById(req.params.id)
    if(!note){return res.status(404).send("Not found")}

    if(note.user.toString() != req.user.id)
    {
        return res.status(401).send("Not allowed ");
    }
    note = await Notes.findByIdAndDelete(req.params.id)
    res.json({"Sucess":"Note has bee deleted",note:note});
});
module.exports = router;