import { useState } from "react";
import noteContext from "./noteContext";


const NoteState = (props) => {
    const host = 'http://localhost:5000'

    const notesinitial = []

    const [notes, setNotes] = useState(notesinitial);
    //get note
    const getnote = async () => {
         ("getting note")
        const response = await fetch(`${host}/api/notes/fetchallnotes`, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                "auth-token" : localStorage.getItem('token')
            },
            body: JSON.stringify()
        });
        const json = await response.json()
        setNotes(json)
    }
    //Add notes
    const addnote = async (title, description, tag) => {
        const response = await fetch(`${host}/api/notes/addnote`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "auth-token" : localStorage.getItem('token')
            },
            body: JSON.stringify({title,description,tag})
        });
        const json  = response.json();
        const note = {
            _id: "",
            user: "user1",
            title: title,
            description: description,
            tag: tag,
            date: "2026-08-07T05:28:32.671Z"
        }
        setNotes([...notes, note]);
    }
    //delete note
    const deletenote = async (id) => {
         const response = await fetch(`${host}/api/notes/deletenote/${id}`, {
            method: "DELETE",
            headers: {
                "Content-Type": "application/json",
                "auth-token" : localStorage.getItem('token')
            },
            // body: JSON.stringify(id)
        });
        const json  = response.json();

        // const data = await response.json();
        

        const newNotes = notes.filter((note) => note._id !== id);


        setNotes(newNotes);
    }
    //update notes //token "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyIjp7ImlkIjoiNmE3YWExMTczMmNhMjA4MDZhZGZiOTY5In0sImlhdCI6MTc4NjQyMTUyN30.rZZv9-q0IMelZX65DdD9MvcgW5v7LomWbWZGA0F4mrM
   const editnote = async (id, title, description, tag) => {
    const response = await fetch(`${host}/api/notes/updatenote/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
            "auth-token": localStorage.getItem('token')
        },
        body: JSON.stringify({ title, description, tag })
    });

    const data = await response.json();
    let newnote = JSON.parse(JSON.stringify(notes))
    for (let index = 0; index < notes.length; index++) {
        const element = notes[index];

        if (element._id === id) {
            newnote[index].title = title;
            newnote[index].description = description;
            newnote[index].tag = tag;
            
           
        }
        
    }
    
    setNotes(newnote)
};

    return (
        <noteContext.Provider value={{ notes, addnote, editnote, deletenote ,getnote}}>
            {props.children}
        </noteContext.Provider>
    );
};
export default NoteState;