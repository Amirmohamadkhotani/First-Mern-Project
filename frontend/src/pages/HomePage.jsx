
import React, { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import Navbar from '../components/Navbar'
import RateLimitedUI from '../components/RateLimitedUI.jsx'
import NoteCard from '../components/NoteCard.jsx'
import api from '../lib/axios.js'
import NotesNotFound from '../components/NotesNotFound';


const HomePage = () => {
  const [isRateLimited , setIsRateLimited] = useState(false);
  const [notes , setNotes] = useState([]);
  const [loading , setLoading] = useState(true);

  useEffect(() => {
    const fetchNotes = async () => {
      try {
        const res = await api.get("/notes")
        
        console.log(res.data);
        setNotes(res.data) 
        setIsRateLimited(false)
      } catch (error) {
        console.log("Error fetching")
        console.log(error)
        if(error.response?.status === 429){
          setIsRateLimited(true)
        } else{
          toast.error("Failed to load notes")
        }
      } finally {
        setLoading(false)
      }
    }
    fetchNotes();
  },[])
  return (
    
    <div className="min-vh-100">
      <Navbar />
      
      {isRateLimited && <RateLimitedUI />}

      <div className="container mx-auto p-4 mt-4" style={{ maxWidth: '1280px' }}>
      {loading && (<div className="text-center text-primary py-5">Loading notes...</div>)}
      </div>
      {notes.length === 0 && !isRateLimited && <NotesNotFound />} 

      {notes.length > 0 && !isRateLimited && (
      <div className="row g-4 p-4 " style={{ maxWidth: '1100px' }}>
        {notes.map((note) => (
           <NoteCard key={note._id}  note={note} setNotes={setNotes} className="col-12 col-md-6 col-lg-4"/>
          
        ))}
      </div>
    )}

    </div>
    
  )
}

export default HomePage