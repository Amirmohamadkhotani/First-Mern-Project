import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import { Link } from 'react-router-dom';
import api from '../lib/axios';
import { LoaderIcon } from "lucide-react";
import { ArrowLeft, Trash2 } from 'lucide-react';

const NoteDetailPage = () => {

  const [note, setNote] = useState(null);
  const [loading , setLoading] = useState(true);
  const [saving,setSaving] = useState(false)
  
  const navigate = useNavigate()

  const { id } = useParams()
  
  useEffect(() => {
    const fetchNote = async() => {
      try {
        const res = await api.get(`/notes/${id}`)
        setNote(res.data)
      } catch (error) {
        console.log("Error in fetching note", error)
        toast.error("Failed to fetch the note")
      } finally{
        setLoading(false);
      }
    }

    fetchNote();
  }, [id])
  
  const handleDelete = async () => {
    if(!window.confirm("Are you sure you want to delete this note?")) return;
    try {
      await api.delete(`/notes/${id}`)
      toast.success("Note deleted")
      navigate("/")
    } catch (error) {
        console.log("Error in handleDelete")
        toast.error("Failed to delete note");
    }
  }

  const handleSave = async() => {
    if (!note.title.trim() || !note.content.trim()){
      toast.error("Please add a title or content");
      return;
    }
    setSaving(true)
    try {
      await api.put(`/notes/${id}` , note)
      toast.success("Note Updated successfully")
      navigate("/")
    } catch (error) {
        console.log("Error saving the note:", error)
        toast.error("Failed to update note");
    } finally{
      setSaving(false)
    }
  }


  if (loading) {
    return (
      <div className="min-vh-100 d-flex align-items-center justify-content-center bg-dark">
        <div className="spinner-border text-success" role="status" style={{ width: "3rem", height: "3rem" }}>
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>

    );
  }


  return (
    <div className="min-vh-100 bg-dark py-5">
      <div className="container">
        <div className="mx-auto" style={{ maxWidth: '720px' }}>
          <div className="d-flex justify-content-between align-items-center mb-4">
            <Link to="/" className="btn btn-outline-secondary d-flex align-items-center gap-2">
              <ArrowLeft size={18} />
              Back to Notes
            </Link>

            <button onClick={handleDelete} className="btn btn-outline-danger d-flex align-items-center gap-2">
              <Trash2 size={18} />
              Delete Note
            </button>
          </div>
          <div className="card bg-warning">
            <div className="card-body">
              <div className="mb-3">
                <label htmlFor="noteTitle" className="form-label">Title</label>
                <input
                  type="text"
                  id="noteTitle"
                  placeholder="Note title"
                  className="form-control bg-dark text-white"
                  value={note.title}
                  onChange={(e) => setNote({ ...note, title: e.target.value })}
                />
              </div>

              <div className="mb-3">
                <label htmlFor="noteContent" className="form-label">Content</label>
                <textarea
                  id="noteContent"
                  placeholder="Write your note here..."
                  className="form-control bg-dark text-white"
                  style={{ height: "8rem" }}  // 32 x 0.25rem = 8rem approx
                  value={note.content}
                  onChange={(e) => setNote({ ...note, content: e.target.value })}
                />
              </div>

              <div className="d-flex justify-content-end">
                <button 
                  className="btn btn-success" 
                  disabled={saving} 
                  onClick={handleSave}
                >
                  {saving ? "Saving..." : "Save Changes"}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};



export default NoteDetailPage