// // import React, { useState } from "react";
// // import "../styles/Dashboard.css";
 
// // function Dashboard() {
// //   const [notes, setNotes] = useState([
// //     { id: 1, title: "First Note", content: "This is my first note" },
// //     { id: 2, title: "Second Note", content: "This is my second note" }
// //   ]);
 
// //   const handleDelete = (id) => {
// // setNotes(notes.filter((note) => note.id !== id));
// //   };
 
// //   return (
// //     <div className="dashboard">
// //       <h2>My Notes</h2>
// //       <button className="add-note-btn">+ Add Note</button>
 
// //       <table className="notes-table">
// //         <thead>
// //           <tr>
// //             <th>Title</th>
// //             <th>Content</th>
// //             <th>Actions</th>
// //           </tr>
// //         </thead>
// //         <tbody>
// //           {notes.map((note) => (
// //               <tr key = {note.id}>
// //               <td>{note.title}</td>
// //               <td>{note.content}</td>
// //               <td>
// //                 <button className="action-btn edit-btn">Edit</button>
// //                 <button onClick={() => handleDelete(note.id)}>Delete</button>
// //               </td>
// //             </tr>
// //           ))}
// //         </tbody>
// //       </table>
// //     </div>
// //   );
// // }
 
// // export default Dashboard;
// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import AddNoteForm from "./AddNoteForm";
// import "../styles/Dashboard.css";

// function Dashboard() {
//   const [notes, setNotes] = useState([]);
//   const [showForm, setShowForm] = useState(false);
//   const [editingNote, setEditingNote] = useState(null);
//   const userId = 1; // Replace with dynamic user ID if needed

//   useEffect(() => {
//     fetchNotes();
//   }, []);

//   const fetchNotes = async () => {
//     try {
//       const response = await axios.get(`http://localhost:8080/api/notes/${userId}`);
//       setNotes(response.data);
//     } catch (error) {
//       console.error("Error fetching notes:", error);
//     }
//   };

//   const handleDelete = async (id) => {
//     try {
//       await axios.delete(`http://localhost:8080/api/notes/${id}`);
//       setNotes(notes.filter((note) => note.id !== id));
//     } catch (error) {
//       console.error("Error deleting note:", error);
//     }
//   };

//   const handleNoteAdded = () => {
//     fetchNotes();
//     setShowForm(false);
//   };

//   const handleEdit = (note) => {
//     setEditingNote(note);
//   };

//   const handleUpdate = async () => {
//     try {
//       await axios.post("http://localhost:8080/api/notes", {
//         id: editingNote.id,
//         title: editingNote.title,
//         description: editingNote.description,
//         userId: userId
//       });
//       setEditingNote(null);
//       fetchNotes();
//     } catch (error) {
//       console.error("Error updating note:", error);
//     }
//   };

//   return (
//     <div className="dashboard">
//       <h2>My Notes</h2>
//       <button className="add-note-btn" onClick={() => setShowForm(!showForm)}>
//         + Add Note
//       </button>

//       {showForm && <AddNoteForm userId={userId} onNoteAdded={handleNoteAdded} />}

//       <table className="notes-table">
//         <thead>
//           <tr>
//             <th>Title</th>
//             <th>Description</th>
//             <th>Actions</th>
//           </tr>
//         </thead>
//         <tbody>
//           {notes.map((note) => (
//             <tr key={note.id}>
//               <td>
//                 {editingNote?.id === note.id ? (
//                   <input
//                     value={editingNote.title}
//                     onChange={(e) =>
//                       setEditingNote({ ...editingNote, title: e.target.value })
//                     }
//                   />
//                 ) : (
//                   note.title
//                 )}
//               </td>
//               <td>
//                 {editingNote?.id === note.id ? (
//                   <textarea
//                     value={editingNote.description}
//                     onChange={(e) =>
//                       setEditingNote({ ...editingNote, description: e.target.value })
//                     }
//                   />
//                 ) : (
//                   note.description
//                 )}
//               </td>
//               <td>
//                 {editingNote?.id === note.id ? (
//                   <>
//                     <button onClick={handleUpdate}>Save</button>
//                     <button onClick={() => setEditingNote(null)}>Cancel</button>
//                   </>
//                 ) : (
//                   <>
//                     <button onClick={() => handleEdit(note)}>Edit</button>
//                     <button onClick={() => handleDelete(note.id)}>Delete</button>
//                   </>
//                 )}
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// }

// export default Dashboard;
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Dashboard.css";
 
function Dashboard() {
  const [notes, setNotes] = useState([]);
  const navigate = useNavigate();
  
  useEffect(() => {
  const userId = localStorage.getItem("userId"); // get logged-in user id
  if (!userId) return;
 
  fetch(`http://localhost:8080/api/notes/${userId}`) // updated endpoint
      .then((res) => res.json())
      .then((data) => setNotes(data))
      .catch((err) => console.error("Error fetching notes:", err));
  }, []);
  
  const handleDelete = async (id) => {
    const userId = localStorage.getItem("userId");
  await fetch(`http://localhost:8080/api/notes/${id}`, { method: "DELETE" });
  
    // Re-fetch notes for this user
  fetch(`http://localhost:8080/api/notes/${userId}`)
      .then((res) => res.json())
      .then((data) => setNotes(data));
  };
 
  return (
    <div className="dashboard">
      <h2>My Notes</h2>
      <button className="add-note-btn" onClick={() => navigate("/add-note")}>
        + Add Note
      </button>
 
      {notes.length > 0 ? (
        <table className="notes-table">
          <thead>
            <tr>
              <th>Title</th>
              <th>Content</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {notes.map((note) => (
                <tr key ={note.id}>
                <td>{note.title}</td>
                <td>{note.content}</td>
                <td>
                  <button className="action-btn edit-btn">Edit</button>
                  <button
                    className="action-btn delete-btn"
                    onClick={() => handleDelete(note.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p>No notes available. Add your first note!</p>
      )}
    </div>
  );
}
 
export default Dashboard;