// import React, { useState } from "react";
// import axios from "axios";
 
// function AddNoteForm({ userId, onNoteAdded }) {
//   const [title, setTitle] = useState("");
//   const [description, setDescription] = useState("");
 
//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//         await axios.post("http://localhost:8080/api/notes", {
//         title,
//         description,
//         userId
//       });
//       setTitle("");
//       setDescription("");
//       onNoteAdded();
//     } catch (error) {
//       alert("Error adding note");
//     }
//   };
 
//   return (
//     <form onSubmit={handleSubmit}>
//       <h3>Add Note</h3>
//       <input
//         type="text"
//         placeholder="Title"
//         value={title}
//         onChange={e => setTitle(e.target.value)}
//       /><br/>
//       <textarea
//         placeholder="Description"
//         value={description}
//         onChange={e => setDescription(e.target.value)}
//       /><br/>
//       <button type="submit">Add Note</button>
//     </form>
//   );
// }
 
// export default AddNoteForm;
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/AddNoteForm.css";
 
function AddNoteForm() {
  const [form, setForm] = useState({ title: "", content: "" });
  const navigate = useNavigate();
 
  const handleChange = (e) => {
setForm({ ...form, [e.target.name]: e.target.value });
  };
 
  const handleSubmit = async (e) => {
  e.preventDefault();
  const userId = localStorage.getItem("userId"); // get logged-in user id
 
await fetch("http://localhost:8080/api/notes", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...form, userId }), // attach userId
  });
 
  navigate("/dashboard"); // redirect to dashboard
};
 
  return (
    <div className="addnote-container">
      <div className="addnote-card">
        <h2>Add New Note</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="title"
            placeholder="Enter note title"
            value={form.title}
            onChange={handleChange}
            required
          />
          <textarea
            name="content"
            placeholder="Enter note content"
            value={form.content}
            onChange={handleChange}
            required
          />
          <button type="submit">Save Note</button>
        </form>
      </div>
    </div>
  );
}
 
export default AddNoteForm;