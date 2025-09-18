import React from "react";
 
function NoteItem({ note, onDelete }) {
  return (
    <div style={{border:"1px solid gray", margin:"10px", padding:"10px"}}>
      <h3>{note.title}</h3>
      <p>{note.content}</p>
      <small>
        Created: {new Date(note.createdAt).toLocaleString()} <br/>
        Updated: {new Date(note.updatedAt).toLocaleString()}
      </small>
      <br/>
        <button onClick={()=>onDelete(note.id)}>Delete</button>
    </div>
  );
}
 
export default NoteItem;