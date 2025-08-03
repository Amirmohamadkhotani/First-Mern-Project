import React from 'react'
import './App.css';
import HomePage from './pages/HomePage.jsx'
import CreatePage from './pages/CreatePage.jsx'
import NoteDetailPage from './pages/NoteDetailPage.jsx'
import { BrowserRouter, Routes, Route } from "react-router-dom";

const App = () => {
  return (
    <div className="position-relative h-100 w-100">
  <div
    className="position-absolute top-0 start-0"
    style={{
      zIndex: -10,
      height: '100%',
      width: '100%',
      padding: '6rem 1.25rem', // py-24 = 6rem, px-5 = 1.25rem
      display: 'flex',
      alignItems: 'center',
      background: 'radial-gradient(125% 125% at 50% 10%, #000 60%, #00FF9D40 100%)'
    }}
  />
      <Routes>
        <Route path="/" element={<HomePage />}></Route>
        <Route path="/create" element={<CreatePage />}></Route>
        <Route path="/notes/:id" element={<NoteDetailPage />}></Route>
      </Routes>
    </div>
  )
}

export default App