const express = require('express');
const fetchuser = require('../middleware/fetchuser');
const Notes = require('../models/Note');
const  router = express.Router();
const { body, validationResult } = require('express-validator');
const { findAllByTestId } = require('@testing-library/dom');
const Note = require('../models/Note');


// FETCH ALL NOTES OF A USER
router.get('/fetchAllNotes', fetchuser, async (req,res)=>{
  try {
     const notes = await Notes.find({user: req.user.id});
    res.json(notes);
  } catch (error) {
              console.log(error)
        res.status(500).send("Internal Server Error");
        }
  
})


// ADD A NOTE

// {
//   "title": "Learn Python",
//   "description": "Understand schema, model, and middleware",
//   "tags":[ "backend"],
//   "content" : "This is the content of my first updated note"
// }

router.post('/addNote', fetchuser, [
      body('title','Title cannot be empty').isLength({min : 3}),
      // body('description', 'Description cannot be empty').isLength({min : 3}),
      body('content', 'Content cannot be empty').isLength({min : 3}),
      body('tags', 'Tag cannot be empty').exists()
  ],
async (req,res)=>{
  const result = validationResult(req);
    if (!result.isEmpty()) {
      return res.status(400).json({result : result.array()})}
  try{
    const {title, content,tags} = req.body;
   const note = await Notes.create({
      user : req.user.id,
      title : title,
      // description : description,
      content : content,
      tags : tags
   })
   await note.save();
    res.status(201).json(note);
    }catch (error) {
              console.log(error)
        res.status(500).send("Internal Server Error");
        }
})

// UPDATE THE NOTE

// {
//   "title": "Learn Python",
//   "description": "Understand schema, model, and middleware",
//   "tags":[ "backend"],
//   "content" : "This is the content of my first updated note"
// }

router.put('/updateNote/:id', fetchuser, async (req,res)=>{
  try {
   const {title, content,tags} = req.body;
   const newNote ={};
   if (title)
    {newNote.title = title}
  //  if (description)
  //   {newNote.description = description}
   if (tags)
    {newNote.tags = tags}
    if (content)
    {newNote.content = content}
   
  //  Find the note and update it
  let note = await Note.findById(req.params.id);
  if (!note){
   return res.status(401).send("Note not found!");
  }
  if (note.user.toString() != req.user.id){
   return res.status(401).send("User Access Denied!");
  }
  note = await Note.findByIdAndUpdate((req.params.id),{$set : newNote}, {new:true}) ; 
  res.json(note);
     
  }catch (error) {
              console.log(error)
        res.status(500).send("Internal Server Error");
        }
});
      
// DELETE THE NOTE
router.delete('/deleteNote/:id', fetchuser, async (req,res)=>{
  try {
  //  const {title, content,tags} = req.body;

  //  Find the note and delete it
  let note = await Note.findById(req.params.id);
  if (!note){
   return res.status(401).send("Note not found!");
  }
  // Check if the user has access or not
  if (note.user.toString() != req.user.id){
   return res.status(401).send("User Access Denied!");
  }

  note = await Note.findByIdAndDelete(req.params.id) ; 
  res.json({
    "Success" : "Note Deleted Successfully",
    "note" : note
  });
     
  }catch (error) {
              console.log(error)
        res.status(500).send("Internal Server Error");
        }        
});



module.exports = router;

