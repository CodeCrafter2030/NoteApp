import React, { useEffect, useState } from "react";
import "./Notes.css"; // we’ll style this separately
import { Link } from "react-router-dom";
import { FaCopy, FaEye, FaShareAlt, FaTrash } from "react-icons/fa";
import { FaEdit } from "react-icons/fa";

function Notes() {
  const [notes, setNotes] = useState([]);

  useEffect(() => {
    // Fetch saved notes from localStorage when page loads
    const storedNotes = JSON.parse(localStorage.getItem("content")) || [];
    setNotes(storedNotes);
  }, []);

  const deleteNote = (id) => {
    // Remove the note with this id
    const updatedNotes = notes.filter((note) => note.id !== id);
    localStorage.setItem("content", JSON.stringify(updatedNotes)); // update localStorage
    setNotes(updatedNotes); // update UI
  };

  const copyNote = (content) => {
    navigator.clipboard
      .writeText(content) // Copy to clipboard
      .then(() => {
        alert("Note copied to clipboard!");
      })
      .catch((err) => {
        console.error("Failed to copy: ", err);
      });
  };

  return (
    <div className="all-notes-page">
      <h1 className="page-title">📝 Your Notes</h1>

      {notes.length === 0 ? (
        <p className="empty-message">No notes found. Create your first note!</p>
      ) : (
        <div className="notes-grid">
          {notes.map((note) => (
            <div key={note.id} className="note-card">
              <div className="card-header">
                <div className="title-section">
                  <h3 className="note-title">{note.title}</h3>
                </div>

                {/* buttons */}
                <div className="card-buttons">
                  <Link to={`/edit/${note.id}`}>
                    <FaEdit size={24} />
                  </Link>
                  <Link to={`/notesview/${note.id}`} className="view-btn">
                    <FaEye size={24} />
                  </Link>
                  <FaTrash
                    onClick={() => deleteNote(note.id)}
                    size={24}
                    color="red"
                  />
                  <FaCopy onClick={() => copyNote(note.value)} size={24} />
                  <FaShareAlt
                    onClick={() => {
                      const noteLink = `${window.location.origin}/notesview/${note.id}`;
                      console.log(noteLink);
                      navigator.clipboard
                        .writeText(noteLink)
                        .then(() => alert("Link copied to clipboard!"))
                        .catch((err) =>
                          console.error("Failed to copy link:", err)
                        );
                    }}
                    size={24}
                  />
                </div>
                {/* buttons end  */}
              </div>
              <p className="note-content">{note.value}</p>

              {/* buttons */}
              {/* <Link to={`/notesview/${note.id}`} className="view-btn">
                View
              </Link> */}
              {/* <button onClick={() => copyNote(note.value)}><FaCopy size={24} /></button> */}
              {/* <button onClick={() => deleteNote(note.id)}>Delete</button> */}
              {/* <Link to={`/edit/${note.id}`}>Edit</Link> */}
              {/* buttons */}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Notes;
