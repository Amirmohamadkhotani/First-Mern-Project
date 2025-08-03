import Note from "../models/Note.js";

export const getAllNotes = async (_, res) => {
  try {
    const notes = await Note.find().sort({createdAt: -1}); // واکشی همه یادداشت‌ها از دیتابیس
    res.status(200).json(notes);     // ارسال پاسخ با لیست نوت‌ها
  } catch (error) {
    console.error("Error fetching notes:", error);
    res.status(500).json({ message: "خطا در واکشی یادداشت‌ها" });
  }
};

export const getNoteById = async (req, res) => {
  try {
    const note = await Note.findByIdAndUpdate(req.params.id);
    if(!note) return res.status(404).json({message:"Note not found!"}) 
    res.status(200).json(note);     // ارسال پاسخ با لیست نوت‌ها
  } catch (error) {
    console.error("Error fetching note:", error);
    res.status(500).json({ message: "خطا در واکشی یادداشت‌ا" });
  }
};

export const creatANote = async (req,res) => {
    try {
        const {title,content} = req.body
        const note = new Note({title:title, content:content})
        const savedNotes = await note.save()
        res.status(201).json(savedNotes)
    } catch (error) {
        console.error("Error fetching notes:", error);
        res.status(500).json({ message: "خطا در واکشی یادداشت‌ها" });
        
    }
};

export const updateNote = async (req,res) => {
    try {
     const {title,content} = req.body  
     const updatedNote = await Note.findByIdAndUpdate(req.params.id,{title,content},{new: true})
     if(!updatedNote) return res.status(404).json({message:"Note not found"})
     res.status(200).json(updatedNote)
    } catch (error) {
        console.error("error in updateNote controller", error)
        res.status(500).json({message: "internal server error"})
        
    }
};

export const deleteNote = async (req,res) => {
    try{
    const deletedNote = await Note.findByIdAndDelete(req.params.id)
    if(!deletedNote) return res.status(404).json({message:"Note not found"})
    res.status(200).json({message:"Note deleted succesfully"})
    } catch (error) {
        console.error("error in deleteNote controller", error)
        res.status(500).json({message: "internal server error"})
        
    }
};

