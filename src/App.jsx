import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './App.css'
import Navbar from './components/Navbar'
import SavedNotes from './components/SavedNotes'
import Home from './components/Home'
import { useState } from 'react'
function App() {
  const [notes, setNotes] = useState([]);
  const router = createBrowserRouter([
    {
      path: "/",
      element: <><Navbar/><Home notes={notes} setNotes={setNotes}/></>
    },
    {
      path: "/Saved_notes",
      element: <><Navbar/><SavedNotes notes={notes}/></>
    }])
  return (
    <>
      <RouterProvider router={router} />

    </>
  )
}

export default App
