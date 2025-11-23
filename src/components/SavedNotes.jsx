import React from 'react'

const SavedNotes = ({ notes }) => {
  return (
    <>
      <div className="container">
        <div className='save'>
          <h1>Saved Notes</h1>
          <div className='grid'>{notes.map((note => (
            <div className='card'>
              <div className="time">
              <div className='emoji'>{note.emoji}</div>
              <div className='date'>{note.date}</div>
              </div>
              <div className='text'>{note.Text}</div>
            </div>
          )))}</div>
        </div>
      </div>
    </>
  )
}

export default SavedNotes

