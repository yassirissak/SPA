import { useState } from "react";
import Header from "./components/Header";
import ProjectForm from "./components/Projectform";
import SearchBar from "./components/SearchBar";
import ProjectList from "./components/ProjectList";

function App() {
  // State to store all projects
  const [projects, setProjects] = useState([]);

  // State for search input
  const [searchTerm, setSearchTerm] = useState("");

  // Function to add a new project
  const addProject = (newProject) => {
    setProjects([...projects, newProject]);
  };

  // Filter projects based on search term
  const filteredProjects = projects.filter((project) =>
    project.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="container">
      <Header />

      <ProjectForm addProject={addProject} />

      <SearchBar
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
      />

      <ProjectList projects={filteredProjects} />
    </div>
  );
}

export default App;

