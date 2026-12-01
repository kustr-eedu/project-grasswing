import { useState, useEffect } from "react";
import axios from "axios";
import "./noteSystem.css";

const NoteSystem = () => {

  const [notes, setNotes] = useState([]);
  const [text, setText] = useState("");
  const [string, setString] = useState("");

  const getNotes = async () => {
    try {
      const res = await axios.get(
        `http://localhost:3001`
      );
      setNotes(res.data);

    } catch (error) {
      console.log(error);
    }
  };

  const createNotes = async () => {
    try {
      await axios.post(`http://localhost:3001/create`, { notes: text });
      setText("");
      getNotes();;
    } catch (error) {
      console.log(error);
    }
  };

  const deleteNotes = async () => {
    try {
      await axios.delete(`http://localhost:3001/delete/${string}`);
      setString("");
      getNotes();;
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getNotes();
  }, []);

  return (
    <div className="note-system-container">
      <div className="note-text-container">
        <div className="note-section-text">
          <h2>Write your notes here!</h2>
          <a>This is where you will write and complete your notes and tasks.</a>
          <a>On the left, you write your notes and on the right, you delete them, so be careful where you write them.</a>
        </div>
      </div>
      <section />
      <div className="task-grid">
        <div className="task-container">
          <form>
            <div className="top-bar">
              <input
                type="text"
                placeholder="Feel like creating a note?"
                value={text}
                onChange={(e) => setText(e.target.value)}
              />
              <button className="onSubmitButton" type="button" onClick={createNotes}>
                <a>+</a>
              </button>
            </div>
            <div>
              <ul>
              {notes.map((item, index) => (
                <li key={item.id || index}>
                 {typeof item === "object" ? item.notes : item}
                </li>
              )) }
              </ul>
            </div>
          </form>
        </div>
        <section className="horizontal-sec"/>
        <div className="task-container">
          <form>
            <div className="top-bar">
              <input
                type="text"
                placeholder="Done with the note? Delete it here"
                value={string}
                onChange={(e) => setString(e.target.value)}
              />
              <button className="onSubmitButton" type="button" onClick={deleteNotes}>
                <a>+</a>
              </button>
            </div>
            <div>
              <ul>
              {notes.map((item, index) => (
                <li key={item.id || index}>
                 {typeof item === "object" ? item.notes : item}
                </li>
              )) }
              </ul>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default NoteSystem;
