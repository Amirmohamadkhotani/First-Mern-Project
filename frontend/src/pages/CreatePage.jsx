import { ArrowLeftIcon, Icon } from "lucide-react";
import { useState } from "react";
import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router";

import api from "../lib/axios";

const CreatePage = () => {
  const [title,setTitle] = useState("")
  const [content , setContent] = useState("")
  const [loading,setLoading] = useState(false);
  const navigate = useNavigate()


  const handleSubmit =  async (e) => {
    e.preventDefault()
    
    if(!title.trim() || !content.trim()){
      toast.error("All fields are required")
      return;
    }

    setLoading(true)
    try {
      await api.post("notes", {
        title,
        content
      })
      toast.success("Note created successfully")
      navigate("/")
    } catch (error) {
      console.log("Error creating note", error)
      if(error.response.status === 429) {
        toast.error("SLow down!you're crating to fast"),{
          duration: 4000,
          icon: "💀",
        }
      }
    } finally{
      setLoading(false)
    }

  }

  return (
    <div className="min-vh-100 bg-tertiary text-white">
      <div className="container py-4">
        <div className="mx-auto" style={{ maxWidth: '640px' }}>
          <Link
            to="/"
            className="btn d-inline-flex align-items-center gap-2 mb-4"
            style={{
              backgroundColor: '#00FF9D',
              color: '#000',
              border: 'none',
            }}
          >
            <ArrowLeftIcon
              style={{ width: '1.25rem', height: '1.25rem', color: '#198754' }}
            />
            Back to Notes
          </Link>
          <div className="card bg-dark text-white border-0 shadow-sm">
            <div className="card-body bg-dark rounded">
              <h2 className="card-title fs-4 mb-4">Create New Note</h2>

              <form onSubmit={handleSubmit}>
                {/* Title Field */}
                <div className="mb-4">
                  <label htmlFor="note-title" className="form-label">
                    Title
                  </label>
                  <input
                    type="text"
                    id="note-title"
                    placeholder="Note Title"
                    className="form-control bg-secondary text-white border-0"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                
                  />
                </div>

                {/* Content Field */}
                <div className="mb-4">
                  <label htmlFor="note-content" className="form-label">
                    Content
                  </label>
                  <textarea
                    id="note-content"
                    placeholder="Write your note here..."
                    className="form-control bg-secondary text-white border-0"
                    style={{ height: "8rem" }}
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    
                  />
                </div>

                {/* Submit Button */}
                <div className="d-flex justify-content-end">
                  <button
                    type="submit"
                    className="btn"
                    style={{
                      backgroundColor: '#00FF9D',
                      color: '#000',
                      
                      border: 'none',
                    }}
                    disabled={loading}
                  >
                    {loading ? 'Creating...' : 'Create Note'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>

  )
}

export default CreatePage