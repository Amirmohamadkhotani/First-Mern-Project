import express from "express"
import { creatANote, deleteNote, getAllNotes, updateNote, getNoteById } from "../controllers/notesController.js";

const router = express.Router();

router.get("/", getAllNotes);

router.get("/:id", getNoteById);

router.post("/", creatANote)

router.put("/:id", updateNote)

router.delete("/:id", deleteNote)

export default router
