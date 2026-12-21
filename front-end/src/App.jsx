import { useEffect, useState } from 'react'
import Note from './components/Note'
import notesService from './services/notesService'
import Notification from './components/Notification'
import Footer from './components/Footer'

import './index.css'
const App = () => {

  const [ notes, setNotes ] = useState([])
  const [ newNote, setNewNote ] = useState("Add New Note")
  const [ showAll, setShowAll] = useState(true)
  const [ errorMessage, setErrorMessage] = useState(null)

  useEffect(() => {
    notesService.getAll().then(data => setNotes(data))
  }, [])

  const notesToShow = showAll ? notes : notes.filter((note) => note.important)

  const addNote = (event) => {
    event.preventDefault()
    const newNoteObject = {
      content: newNote,
      important: Math.random() < 0.5,

    }
    notesService.create(newNoteObject).then(data => {
      console.log(data)
      setNotes(notes.concat(data))
      setNewNote('')
    })
  }

  const toggleImportanceOf = (id) => {
    const url = `http://localhost:3001/notes/${id}`
    const note = notes.find(n => n.id === id)
    const changedNote = { ...note, important: !note.important }

    notesService.update(id, changedNote).then(data => {
      setNotes(notes.map(note => note.id === id ? data : note))
    }).catch(error => {
      setErrorMessage(`Note ${note.content} was removed from server`)
      setTimeout(() => setErrorMessage(null), 5000)
      setNotes(notes.filter(note => note.id !== id))
    })
  }
  
  const handleInputChange = (event) => {
    setNewNote(event.target.value)
  }

  return (
    <div>
      <h1>Notes</h1>
      <Notification message={errorMessage}/>
      <div>
        <button onClick={() => setShowAll(!showAll)}>Show {showAll ? 'Important' : 'All'}</button>
      </div>
      <ul>
        {notesToShow.map((note) => 
          <Note key={note.id} note={note} toggleImportance={() => toggleImportanceOf(note.id)} />
        )}
      </ul>
      <form onSubmit={addNote}>
        <input value={newNote} onChange={handleInputChange}/>
        <button type="submit">save</button>
      </form>   
      <Footer />
    </div>
  )
}

export default App