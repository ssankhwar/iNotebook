import NoteContext from "./noteContext";
import { useState } from "react";

const NoteState = (props) => {


  const [notes, setNotes] = useState([]);

  // FETECH ALL NOTES
  const fetchAllNotes = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/note/fetchAllNotes", {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          "access-token": localStorage.getItem("token")
        },
      });

      if (!response.ok) {
        throw new Error(`Response status: ${response.status}`);
      }
      const notesFromMDB = await response.json();
      setNotes(notesFromMDB)
    } catch (error) {
      console.error(error.message);
    }
  }


  // ADD A NOTE
  const addNote = async (title, content, tags) => {
    try {
      const response = await fetch("http://localhost:5000/api/note/addNote", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "access-token": localStorage.getItem("token")
        },
        body: JSON.stringify({ title, content, tags })

      });
      if (!response.ok) {
        throw new Error(`Response status: ${response.status}`);
      }

      const addedNote = await response.json();
      setNotes(notes.concat(addedNote));
    } catch (error) {
      console.error(error.message);
    }
  }

// UPDATE A NOTE
  const updateNote = async (id, title, content, tags) => {
    try {
      const response = await fetch(`http://localhost:5000/api/note/updateNote/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "access-token": localStorage.getItem("token")
        },
        body: JSON.stringify({ title, content, tags })

      });

      if (!response.ok) {
        throw new Error(`Response status: ${response.status}`);
      }

      const result = await response.json();
      console.log(result);

      let newNotes = JSON.parse(JSON.stringify(notes));
      for (let index = 0; index < newNotes.length; index++) {
        const element = notes[index];
        if (element._id === id) {
          newNotes[index].title = title;
          newNotes[index].content = content;
          newNotes[index].tags = tags;
          break;
        }
      }
      setNotes(newNotes);
    } catch (error) {
      console.error(error.message);
    }


  }

  // DELETE THE NOTE
  const deleteNote = async (id) => {
    try {
      const response = await fetch(`http://localhost:5000/api/note/deleteNote/${id}`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          "access-token": localStorage.getItem("token")
        },
      });

      if (!response.ok) {
        throw new Error(`Response status: ${response.status}`);
      }

      const jsonResponse = await response.json();
      console.log(jsonResponse)

      const notesAfterDeletions = notes.filter((note) => {
        return note._id !== id;
      });
      setNotes(notesAfterDeletions);
    } catch (error) {
      console.error(error.message);
    }

  }

  return (
    <NoteContext.Provider value={{ notes, addNote, updateNote, deleteNote, fetchAllNotes }}>
      {props.children}
    </NoteContext.Provider>
  )
}

export default NoteState;