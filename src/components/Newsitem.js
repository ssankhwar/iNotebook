import { useContext } from 'react'
import noteContext from '../context/notes/noteContext'

const Newsitem = (props) => {

    const context = useContext(noteContext);
    const { deleteNote } = context;
    const { note, handleUpdateNote } = props;

    const onUpdateNote = () => {
        handleUpdateNote(note);
    }

    const onDeleteNote = () => {
        deleteNote(note._id);
         props.showAlert("Deleted note successfully","success");
    }

    return (
        <>
            <div className="col-md-3">
                <div className="card my-3">
                    <div className="card-body">
                        <div className="d-flex align-items-center">
                            <h5 className="card-title mx-2">{note.title}</h5>
                            <i className="fa-regular fa-pen-to-square mx-2" onClick={onUpdateNote}></i>
                            <i className="fa-regular fa-trash-can mx-2" onClick={onDeleteNote}></i>
                        </div>
                        <p className="card-text">{note.content}</p>
                    </div>
                </div>
            </div>
        </>
    );

};



export default Newsitem;
