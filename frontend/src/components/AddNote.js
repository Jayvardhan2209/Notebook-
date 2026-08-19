import "./Addnote.css";
import React, { useState, useContext } from "react";
import noteContext from "../context/notes/noteContext";
import { toast } from "react-toastify";

const AddNote = () => {
  const context = useContext(noteContext);
  const { addnote } = context;

  const [note, setNotes] = useState({
    title: "",
    description: "",
    tag: ""
  });

  const handleclick = (e) => {
    e.preventDefault();
    addnote(note.title,note.description,note.tag);
    toast.success("Note Added");
  };

  const onchange = (e) => {
    setNotes({
      ...note,
      [e.target.name]: e.target.value
    });

  };

  return (
    <div>

      <h1 className="d-flex justify-content-center">Add a Note</h1>

      <form>

        {/* Title */}
        <div className="mb-3">
          <label htmlFor="title" className="form-label fs-3">
            <b>Title</b>
          </label>

          <input
            type="text"
            className="form-control"
            id="title"
            name="title"
            value={note.title}
            onChange={onchange}
          />
        </div>

        {/* Description */}
        <div className="mb-3">
          <label htmlFor="description" className="form-label fs-3">
            <b>Description</b>
          </label>

          <textarea
            className="form-control"
            id="description"
            name="description"
            rows="4"
            value={note.description}
            onChange={onchange}
          ></textarea>
        </div>

        {/* Tag */}
        <div className="mb-3">
          <label htmlFor="tag" className="form-label fs-3">
            <b>Tag</b>
          </label>

          <input
            type="text"
            className="form-control"
            id="tag"
            name="tag"
            value={note.tag}
            onChange={onchange}
          />
        </div>

        <div className="d-flex justify-content-center">
          <button
            type="submit"
            className="btn btn-primary submit-btn"
            onClick={handleclick}
          >
            Add note
          </button>
        </div>

      </form>

    </div>
  );
};

export default AddNote;
