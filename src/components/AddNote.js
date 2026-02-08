import React, { useContext, useState } from 'react'
import noteContext from '../context/notes/noteContext'

const AddNote = (props) => {
    const [note, setNote] = useState({
        "title": "",
        "tags": "",
        "content": ""
    } )

    const context = useContext(noteContext);
    const { addNote }  = context;

    const handleClick = (e) => {
        e.preventDefault();
        addNote(note.title, note.content, note.tags);
         props.showAlert(" Note saved successfully ✅","success");
        setNote({
        "title": "",
        "tags": "",
        "content": ""
    })
    }
    const handleOnChange = (e) => {
        setNote({ ...note, [e.target.name]: e.target.value })
    }
    return (
        <div>
            <h1>Create a new note</h1>
            <form>
                <div className="mb-3">
                    <label htmlFor="title" className="form-label">Title</label>
                    <input type="text" className="form-control" id="title" name="title" onChange={handleOnChange} value={note.title}/>
                </div>
                <div className="mb-3">
                <label htmlFor="content" className="form-label">Description</label>
                <textarea className="form-control" id="content" name="content" rows="3" onChange={handleOnChange} value={note.content}></textarea>
                </div>

                <div className="mb-3">
                    <label htmlFor="tags" className="form-label">Tags</label>
                    <input type="text" className="form-control" id="tags" name="tags" onChange={handleOnChange} value={note.tags}/>
                </div>

                <button disabled = {note.title.length < 5 || note.content.length < 5} type="submit" className="btn btn-primary" onClick={handleClick}>Save Note</button>
            </form>
        </div>
    );
};

export default AddNote;
