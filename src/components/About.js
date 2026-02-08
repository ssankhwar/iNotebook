import React from 'react'



const About = () => {
  return (
    <div className="container my-5">
      <h2 className="mb-4">About iNotebook</h2>

      <p className="lead">
        iNotebook is a simple and secure note-taking application that helps you
        organize your thoughts, ideas, and tasks in one place.
      </p>

      <hr />

      <h4>✨ Why iNotebook?</h4>
      <ul>
        <li>Create, edit, and delete notes easily</li>
        <li>Access your notes anytime, anywhere</li>
        <li>Secure authentication using login & signup</li>
        <li>Clean and distraction-free interface</li>
      </ul>

      <h4 className="mt-4">🔒 Security</h4>
      <p>
        Your notes are private and secure. Only authenticated users can access
        and manage their notes.
      </p>

      <h4 className="mt-4">🚀 Tech Stack</h4>
      <ul>
        <li>Frontend: React & Bootstrap</li>
        <li>Backend: Node.js, Express</li>
        <li>Database: MongoDB</li>
        <li>Authentication: JWT</li>
      </ul>

      <p className="mt-4 text-muted">
        Built with ❤️ to help you stay organized and productive.
      </p>
    </div>
  );
};

export default About;
