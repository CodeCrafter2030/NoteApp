import React, { useState } from "react";
import './Home.css'

function Home() {
  const [title, setTitle] = useState("");
  const [value, setValue] = useState("");
  const note = [{ title, value }];

  function handleClick() {
    if (title !== "" && value !== "") {
      // 1. Get existing notes from localStorage
      const existingNotes = JSON.parse(localStorage.getItem("content") || "[]");

      // 2. Create new note object
      const newNote = { title, value, id: Date.now() };
      //  const formateDate = Date.now().toLocaleString();

      // 3. Add new note to array
      const updatedNotes = [...existingNotes, newNote];

      // 4. Save updated array back to localStorage
      localStorage.setItem("content", JSON.stringify(updatedNotes));


      // 5. Clear input fields
      alert("Note created successfully...");
      setTitle("");
      setValue("");
    }
  }

  return (
    <div>
      <div className="create-note">
        <div className="note-title">
          <input
            type="text"
            placeholder="Enter title for Note"
            id="input-field"
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
            }}
          />
          <button id="create-button" onClick={handleClick}>Create Note</button>
        </div>

        <div className="text-area">
          <textarea
            name="text"
            id="text-area"
            placeholder="Write your content here"
            value={value}
            onChange={(e) => {
              setValue(e.target.value);
            }}
          />
        </div>
      </div>
    </div>
  );
}

export default Home;
