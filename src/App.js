import './App.css';
import React, { useState } from 'react';

function NotesApp() {
  const [notes, setNotes] = useState([]);
  const [newNote, setNewNote] = useState('');

  const addNote = () => {
    if (!newNote.trim()) return;
    setNotes([...notes, newNote]);
    setNewNote('');
  };

  const deleteNote = (index) => {
    setNotes(notes.filter((_, i) => i !== index));
  };

  return (
    <div className="notes-container">
      <h2>Notes</h2>
      <div className="input-group">
        <input
          type="text"
          value={newNote}
          onChange={e => setNewNote(e.target.value)}
          placeholder="Type your note..."
        />
        <button onClick={addNote}>Add</button>
      </div>
      <div className="notes-list">
        {notes.map((note, idx) => (
          <div key={idx} className="note-card">
            <p>{note}</p>
            <button onClick={() => deleteNote(idx)}>Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default NotesApp;
