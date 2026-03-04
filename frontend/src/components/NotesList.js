import { useEffect, useState } from "react";
import axios from "axios";

function NotesList() {
  const [notes, setNotes] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/notes")
      .then(res => setNotes(res.data));
  }, []);

  return (
    <div className="mt-4">
      {notes.map(note => (
        <div className="card mb-2" key={note._id}>
          <div className="card-body">
            <h5>{note.title}</h5>
            <p>{note.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export default NotesList;
