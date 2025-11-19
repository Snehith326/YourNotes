const express = require('express');
const router = express.Router();
const fetchuser = require("../middleware/fetchuser");
const Notes = require("../models/Notes");
const { body, validationResult } = require('express-validator');

console.log("Notes routes being loaded...");

// Route 1: Get all notes of logged in user
router.get('/fetchallnotes', fetchuser, async (req, res) => {
    console.log("=== GET /fetchallnotes route hit ===");
    console.log("User ID:", req.user.id);
    console.log("User ID type:", typeof req.user.id);
    
    try {
        // First, let's check if there are any notes at all in the database
        const allNotes = await Notes.find({});
        console.log("All notes in database:", allNotes);
        
        // Then check for user-specific notes
        const userNotes = await Notes.find({ user: req.user.id });
        console.log("Notes found for user:", userNotes);
        console.log("Number of notes found:", userNotes.length);
        
        res.json(userNotes);
    }
    catch(error) {
        console.error("Error fetching notes:", error.message);
        res.status(500).send("Internal Server Error");
    }
});

// Route 2: Add a new note
router.post('/addnote', fetchuser, [
    body('title', 'Enter a valid Title').isLength({ min: 3 }),
    body('description', 'Description must be at least 5 characters').isLength({ min: 5 }),
], async (req, res) => {
    console.log("=== POST /addnote route hit ===");
    console.log("User ID:", req.user.id);
    console.log("User ID type:", typeof req.user.id);
    console.log("Request body:", req.body);
    
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            console.log("Validation errors:", errors.array());
            return res.status(400).json({ errors: errors.array() });
        }
        
        const { title, description, tag } = req.body;
        const note = new Notes({
            title, 
            description, 
            tag, 
            user: req.user.id
        });
        
        console.log("Note object to save:", note);
        const savedNote = await note.save();
        console.log("Note saved successfully:", savedNote);
        console.log("Saved note user field:", savedNote.user);
        
        res.json(savedNote);
    }
    catch(error) {
        console.error("Error saving note:", error.message);
        res.status(500).send("Internal Server Error");
    }
});

router.put('/updatenote/:id', fetchuser, async (req, res) => {
    const {title, description, tag} = req.body;

    const newNote = {};
    if(title){newNote.title = title};
    if(description){newNote.description = description};
    if(tag){newNote.tag = tag};

    let note = await Notes.findById(req.params.id);
    if(!note){return res.status(404).send("Not Found")};

    if(note.user.toString() !== req.user.id){
        return res.status(401).send("Not Allowed");
    }

    note = await Notes.findByIdAndUpdate(req.params.id, {$set: newNote}, {new: true});
    res.json(note);
})

router.delete('/deletenote/:id', fetchuser, async (req, res) => {
    try{
        let note = await Notes.findById(req.params.id);
        if(!note){return res.status(404).send("Not Found")};

        if(note.user.toString() !== req.user.id){
            return res.status(401).send("Not Allowed");
        }

        note = await Notes.findByIdAndDelete(req.params.id);
        res.json({"Success": "Note has been deleted", note: note});
    }
    catch(error){
        console.error("Error deleting note:", error.message);
        res.status(500).send("Internal Server Error");
    }
    
})
console.log("Notes routes loaded successfully");

module.exports = router


