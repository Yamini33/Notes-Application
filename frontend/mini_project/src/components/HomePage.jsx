import React from "react";
import { Link } from "react-router-dom";
import "../styles/HomePage.css"; // optional styling
 
function HomePage() {
  return (
    <div>
      <section className="hero">
        <h1>📒 Notes Application</h1>
        <p>Organize your thoughts, keep track of tasks, and never miss an idea.</p>
        <Link to="/register"><button>Get Started</button></Link>
        <Link to="/login"><button>Login</button></Link>
      </section>
 
      <section className="about">
        <h2>Why this app?</h2>
        <p>
          This Notes App is built with <b>Spring Boot + React</b>.  
          It allows users to securely register, login, and manage personal notes.
        </p>
      </section>
 
      <section className="features">
        <h2>Features</h2>
        <ul>
          <li>✅ Register & Login securely</li>
          <li>✅ Add, edit, and delete notes</li>
          <li>✅ User-specific notes</li>
          <li>✅ Clean, simple UI</li>
        </ul>
      </section>
 
      <section className="footer">
        <p>© 2025 NotesApp | Made with ❤️ using React & Spring Boot</p>
      </section>
    </div>
  );
}
 
export default HomePage;