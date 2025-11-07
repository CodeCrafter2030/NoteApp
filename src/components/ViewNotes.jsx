import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import "./ViewNotes.css";

function ViewNotes() {
  const { id } = useParams(); // Get the note ID from URL
  const [note, setNote] = useState(null);

  useEffect(() => {
    const storedNotes = JSON.parse(localStorage.getItem("content")) || [];
    const foundNote = storedNotes.find((n) => n.id === Number(id));
    setNote(foundNote);
  }, [id]);

  if (!note) {
    return <p style={{ textAlign: "center", marginTop: "50px" }}>Note not found.</p>;
  }

  return (
    <div className="note-details">
      <Link to="/notes" className="back-btn">← Back to Notes</Link>

      <div className="note-box">
        <h2 className="detail-title">{note.title}</h2>
        <p className="detail-content">{note.value}</p>
      </div>
    </div>
  );
}

export default ViewNotes;
