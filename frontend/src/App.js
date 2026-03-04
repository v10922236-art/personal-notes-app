import AddNote from "./components/AddNote";
import NotesList from "./components/NotesList";

function App() {
  return (
    <div className="container mt-4">
      <h2 className="text-center">Personal Notes App</h2>
      <AddNote />
      <NotesList />
    </div>
  );
}

export default App;
