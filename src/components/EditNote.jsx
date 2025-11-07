import React, { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import "./EditNote.css";

function EditNote() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [note, setNote] = useState(null);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  useEffect(() => {
    const storedNotes = JSON.parse(localStorage.getItem("content")) || [];
    const foundNote = storedNotes.find((n) => n.id === Number(id));
    if (foundNote) {
      setNote(foundNote);
      setTitle(foundNote.title);
      setContent(foundNote.value);
    }
  }, [id]);

  const saveNote = () => {
    const storedNotes = JSON.parse(localStorage.getItem("content")) || [];
    const updatedNotes = storedNotes.map((n) =>
      n.id === Number(id) ? { ...n, title: title, value: content } : n
    );

    localStorage.setItem("content", JSON.stringify(updatedNotes));
    alert("Note updated successfully!");
    navigate("/notes"); // go back to NotesList
  };

  if (!note) {
    return <p style={{ textAlign: "center", marginTop: "50px" }}>Note not found.</p>;
  }

  return (
    <div className="edit-note-page">
      <Link to="/notes" className="back-btn">Back to Notes</Link>

      <div className="edit-note-box">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Note Title"
        />
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Note Content"
        />
        <button onClick={saveNote}>Save</button>
      </div>
    </div>
  );
}

export default EditNote;
