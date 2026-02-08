import { useState } from "react";

function ProjectForm({ addProject }) {
  // Local state for form inputs
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();

    // Prevent empty submissions
    if (!title || !description) return;

    // Create project object
    const newProject = {
      id: Date.now(),
      title: title,
      description: description,
    };

    addProject(newProject);

    // Clear form after submission
    setTitle("");
    setDescription("");
  };

  return (
    <section className="card">
      <h2>Add Project</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Project Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          placeholder="Project Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        ></textarea>

        <button type="submit">Add</button>
      </form>
    </section>
  );
}

export default ProjectForm;
