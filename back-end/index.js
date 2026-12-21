const express = require('express')
const cors = require('cors')

let notes = [
  {
    id: "1",
    content: "HTML is easy",
    important: true
  },
  {
    id: "2",
    content: "Browser can execute only JavaScript",
    important: false
  },
  {
    id: "3",
    content: "GET and POST are the most important methods of HTTP protocol",
    important: true
  }
]

const app = express()


app.use(express.json())
app.use(cors())
app.use(express.static('dist'))

app.get('/', (request, response) => {
  response.send('<h1>Hello World!</h1>')
})

app.get('/api/notes', (request, response) => {
  response.json(notes)
})

app.get('/api/notes/:id', (request, response) => {
  const id = request.params.id
  const note = notes.find(note => note.id === id)

  if(note) {
    response.json(note)
  }
  else {
    response.status(404).send("error 404")
  }

})

app.delete('/api/notes/:id', (request, response) => {
  const id = request.params.id

  notes = notes.filter(note => note.id !== id)
  response.status(204).end()
})

app.put('/api/notes/:id', (request, response) => {
  const id = request.params.id
  const note = notes.find(note => note.id === id)

  if (!note) {
    return response.status(404).end()
  }

  const updatedNote = { ...note, ...request.body, id }
  notes = notes.map(note => note.id === id ? updatedNote : note)
  response.json(updatedNote)
})

const generateId = () => {
  const maxId = notes.length ? Math.max(...notes.map(n => Number(n.id))) : 0
  return (String(maxId + 1))
}

app.post('/api/notes', (request, response) => {
  const body = request.body

  if(!body.content) {
    return response.status(400).json({
      error: 'content missing'
    })
  }

  const note = {
    content: body.content,
    important: body.important || false,
    id: generateId()
  }
  notes = notes.concat(note)
  response.json(note)
})

const PORT = process.env.PORT || 3001

app.listen(PORT, () => {
  console.log('http://localhost:3001');
    
})

