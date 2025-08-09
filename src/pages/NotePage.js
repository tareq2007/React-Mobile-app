import React, { useState, useEffect } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { ReactComponent as ArrowLeft } from '../assets/al.svg';

const NotePage = () => {
  let { id } = useParams();
  let [note, setNote] = useState({ title: '', body: '' });
  let navigate = useNavigate();

  useEffect(() => {
    getNote();
  }, [id]);

  const getNote = async () => {
    if (id === 'new') {
      setNote({ title: '', body: '' });
      return;
    }
    let response = await fetch(`http://localhost:8000/notes/${id}`);
    let data = await response.json();
    setNote(data);
  };

  const createNote = async () => {
    await fetch(`http://localhost:8000/notes/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...note,
        updated: new Date().toISOString().split('T')[0] // date only
      }),
    });
  };

  const updateNote = async () => {
    await fetch(`http://localhost:8000/notes/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...note,
        updated: new Date().toISOString().split('T')[0] // date only
      }),
    });
  };

  const deleteNote = async () => {
    await fetch(`http://localhost:8000/notes/${id}`, {
      method: 'DELETE',
    });
    navigate('/');
  };

  const handleSubmit = async () => {
    if (id !== 'new' && (!note.body && !note.title)) {
      await deleteNote();
    } 
    else if (id !== 'new') {
      await updateNote();
    } 
    else if (id === 'new' && (note.body || note.title)) {
      await createNote();
    }
    navigate('/');
  };

  if (!note) return <h3>Note not found</h3>;

  return (
    <div className="note">
      <div className="note-header">
        <div onClick={handleSubmit} style={{ cursor: 'pointer' }}>
          <ArrowLeft className="icon-arrow-left" />
        </div>
        { id !== 'new' 
          ? <button onClick={deleteNote}>Delete</button>
          : <button onClick={handleSubmit}>Done</button>
        }
      </div>

      {/* Title input */}
<input
  type="text"
  placeholder="Enter title..."
  value={note.title}
  onChange={(e) => setNote({ ...note, title: e.target.value })}
  className="dark-input"
/>


      {/* Body textarea */}
      <textarea
        placeholder="Enter note..."
        onChange={(e) => setNote({ ...note, body: e.target.value })}
        value={note.body}
      />
    </div>
  );
};

export default NotePage;
