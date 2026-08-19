import React, { useContext, useEffectEvent, useEffect, useRef, useState } from "react";
import noteContext from "../context/notes/noteContext";
import AddNote from "./AddNote";
import Noteitem from "./Noteitem";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
function Notes() {
    const navigate = useNavigate();
    const context = useContext(noteContext);
    const { notes, addnote, getnote, editnote } = context;
    const [note, setNotes] = useState({
        id: "",
        title: "",
        description: "",
        tag: ""
    });
    const handleclick = (e) => {
        editnote(note.id,note.etitle,note.edescription,note.etag)
        e.preventDefault();
        refclose.current.click();
        toast.success("Login successful!");
        // addnote(note.title,note.description,note.tag);
    };

    const onchange = (e) => {
        setNotes({
            ...note,
            [e.target.name]: e.target.value
        });

    };


    useEffect(() => {
        console.log(localStorage.getItem('token'))
        if(localStorage.getItem('token'))
        {
            getnote()
        }
        else{
            navigate("/login")
        }
       
    }, [])



    const updatenote = (currentnote) => {
        ref.current.click()
        setNotes({
            id: currentnote._id,
            etitle: currentnote.title,
            edescription: currentnote.description,
            etag: currentnote.tag
        });
    }


    const ref = useRef(null)
    const refclose = useRef(null)

    return (
        <div>
            <AddNote />

            <button type="button" ref={ref} className="btn btn-primary d-none" data-bs-toggle="modal" data-bs-target="#exampleModal">
                Launch demo modal
            </button>
            <div className="modal fade" id="exampleModal" tabindex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
                <div className="modal-dialog">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h1 className="modal-title fs-5" id="exampleModalLabel">Edit note</h1>
                            <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                        </div>
                        <div className="modal-body">
                            <form>

                                {/* Title */}
                                <div className="mb-3">
                                    <label htmlFor="etitle" className="form-label fs-3">
                                        <b>Title</b>
                                    </label>

                                    <input
                                        type="text"
                                        className="form-control"
                                        id="etitle"
                                        name="etitle"
                                        value={note.etitle}
                                        onChange={onchange}
                                    />
                                </div>

                                {/* Description */}
                                <div className="mb-3">
                                    <label htmlFor="edescription" className="form-label fs-3">
                                        <b>Description</b>
                                    </label>

                                    <textarea
                                        className="form-control"
                                        id="edescription"
                                        name="edescription"
                                        rows="4"
                                        value={note.edescription}
                                        onChange={onchange}
                                    ></textarea>
                                </div>

                                {/* Tag */}
                                <div className="mb-3">
                                    <label htmlFor="etag" className="form-label fs-3">
                                        <b>Tag</b>
                                    </label>

                                    <input
                                        type="text"
                                        className="form-control"
                                        id="etag"
                                        name="etag"
                                        value={note.etag}
                                        onChange={onchange}
                                    />
                                </div>

                                <div className="d-flex justify-content-center">
                                    {/* <button
                                        type="submit"
                                        className="btn btn-primary submit-btn"
                                        onClick={handleclick}
                                    >
                                        Add note
                                    </button> */}
                                </div>

                            </form>
                        </div>
                        <div className="modal-footer">
                            <button ref={refclose} type="button" className="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                            <button type="button" className="btn btn-primary" onClick={handleclick}>Update Note</button>
                        </div>
                    </div>
                </div>
            </div>

            <h2 className="d-flex justify-content-center">
                Your Notes
            </h2>

            <div className="row">
                {notes.map((note) => (
                    <Noteitem key={note._id} updatenote={updatenote} note={note} />
                ))}
            </div>
        </div>
    );
}

export default Notes;