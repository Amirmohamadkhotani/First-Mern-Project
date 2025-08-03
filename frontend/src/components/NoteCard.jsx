import React from 'react'
import { Link } from 'react-router-dom'
import { PenSquareIcon, Trash2Icon } from 'lucide-react'
import Note from '../../../backend/src/models/Note'
import { formatDate } from '../lib/utills'
import api from '../lib/axios'


const NoteCard = ({ note , setNotes }) => {

    const handleDelete = async (e, id) => {
        e.preventDefault()

        if(!window.confirm("Are you sure you want to delete this note?")) return
        
        try {
            await api.delete(`/note/${id}`)
            setNotes((prev) => prev.filter(note => note._id !== id))
            toast.success("Note deleted")
        } catch (error) {
            console.log("Error in handleDelete")
            toast.error("Failed to delete note");
        }
    }
  return (
    <Link to={`/notes/${note._id}`} className="card custom-card">
        <div className="card-body">
            <h3 className="card-title text-white">{note.title}</h3>
            <p className="text-secondary" style={{ display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                {note.content}
            </p>

            <div className="d-flex justify-content-between align-items-center mt-3">
                <small className="text-secondary">
                {formatDate(new Date(note.createdAt))}
                </small>

                <div className="d-flex align-items-center gap-1">
                <PenSquareIcon style={{ width: '16px', height: '16px', color: 'gray' }} />
                <button
                    className="btn btn-outline-danger btn-sm"
                    onClick={(e) => handleDelete(e, note._id)}
                >
                    <Trash2Icon style={{ width: '16px', height: '16px' }} />
                </button>
                </div>
            </div>
        </div>

    </Link>
  )
}

export default NoteCard