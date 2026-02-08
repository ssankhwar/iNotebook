import { useContext, useEffect, useState, useRef } from 'react'
import noteContext from '../context/notes/noteContext'
import Newsitem from './Newsitem';
import AddNote from './AddNote';
import { useNavigate  } from "react-router-dom";

const Notes = (props) => {
    const [note, setNote] = useState({
        "id" : "",
        "etitle": "",
        "etags": "",
        "econtent": ""
    })


    const context = useContext(noteContext);
    const { notes, fetchAllNotes , updateNote} = context;
    const ref = useRef(null);
    const refClose = useRef(null);
     const navigate = useNavigate();

    useEffect(() => {
        if (localStorage.getItem("token")){
        fetchAllNotes();
        }else {
            navigate("/login")
        }


        
        // eslint-disable-next-line
    }, []);

    const handleClick = (e) => {
        updateNote(note.id,note.etitle, note.econtent, note.etags);
         refClose.current.click();
        props.showAlert("Updated note successfully","success");
       
    }
    const handleOnChange = (e) => {
        setNote({ ...note, [e.target.name]: e.target.value })
    }
    const handleUpdateNote = (currentNote) => {
        ref.current.click();
        setNote({
            id : currentNote._id,
            etitle: currentNote.title,
            econtent: currentNote.content,
            etags: currentNote.tags
        });

    }

    return (
        <div>
            <AddNote showAlert={props.showAlert}/>

            <button type="button" className="btn btn-primary d-none" data-bs-toggle="modal" data-bs-target="#exampleModal" ref={ref}>
                Launch demo modal
            </button>

            <div className="modal fade" id="exampleModal" tabIndex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
                <div className="modal-dialog">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h1 className="modal-title fs-5" id="exampleModalLabel">Edit Note</h1>
                            <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                        </div>
                        <div className="modal-body">
                            <form>
                                <div className="mb-3">
                                    <label htmlFor="etitle" className="form-label">Title</label>
                                    <input type="text" className="form-control" id="etitle" name="etitle" value={note.etitle} onChange={handleOnChange} />
                                </div>
                                <div className="mb-3">
                                    <label htmlFor="econtent" className="form-label">Description</label>
                                    <textarea className="form-control" id="econtent" name="econtent" rows="3" value={note.econtent} onChange={handleOnChange}></textarea>
                                </div>

                                <div className="mb-3">
                                    <label htmlFor="etags" className="form-label">Tags</label>
                                    <input type="text" className="form-control" id="etags" name="etags" value={note.etags} onChange={handleOnChange} />
                                </div>
                            </form>
                        </div>
                        <div className="modal-footer">
                            <button ref={refClose}type="button" className="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                            <button disabled = {note.etitle.length < 5 || note.econtent.length < 5} type="button" className="btn btn-primary" onClick={handleClick}>Update Note</button>
                        </div>
                    </div>
                </div>
            </div>
            <div className="row my-3">
                <h1>Your Notes</h1>
                
                {!notes.length && (
                    <div className="container">
                    You don’t have any notes yet.<br/>
                    Create your first note to get started 🚀
    
               </div> ) }
                
                {notes.map((note) => {
                    return <Newsitem note={note} key={note._id} handleUpdateNote={handleUpdateNote} showAlert={props.showAlert} />;
                })}
            </div>
        </div>
    );
};

export default Notes;
