import React, { useContext } from "react";
import "./Noteitem.css";
import noteContext from "../context/notes/noteContext";
import { toast } from "react-toastify";

const Noteitem = (props) => {
    const {note,updatenote} = props;
    const context = useContext(noteContext)
    const {deletenote} = context

    return (
        <div className="col-md-4 g-5">
            <div className="card note-card position-relative h-100">
                <div className="card-body">
                    <h5 className="card-title">
                        <b>Title</b> - {note.title}
                    </h5>

                    <p className="card-text">
                        <b>Description</b> - {note.description}
                    </p>

                    <p className="card-text">
                        <b>#</b> {note.tag}
                    </p>

                    <i className="fa-solid fa-trash-can position-absolute bottom-0 end-0 fs-5 m-2" onClick={()=>{deletenote(note._id)
                        toast.warning(`Note ${note.title} deleted`);}}></i>

                    <i className="fa-regular fa-pen-to-square position-absolute top-0 end-0 fs-5 m-2" onClick={()=>updatenote(note)}></i>
                </div>
            </div>
        </div>
    );
};

export default Noteitem;