import { useState } from "react";
import axios from "axios";

function AddNote() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const addNote = async () => {
    await axios.post("http://localhost:5000/api/notes", {
      title,
      description
    });
    window.location.reload();
  };

  return (
    <>
      <input className="form-control mb-2"
        placeholder="Title"
        onChange={e => setTitle(e.target.value)} />

      <textarea className="form-control mb-2"
        placeholder="Description"
        onChange={e => setDescription(e.target.value)} />

      <button className="btn btn-primary" onClick={addNote}>
        Add Note
      </button>
    </>
  );
}

export default AddNote;
