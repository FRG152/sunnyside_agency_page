import React from "react";
import { projects } from "../constants";

const Projects = () => {
  return (
    <div id="projects" className="container_project">
      {projects.map((project) => (
        <React.Fragment>
          <div className={project.image}>
            <div className="project_content">
              <h1 className={`project_title ${project.title_color}`}>
                {project.title}
              </h1>
              <p className={`project_desc ${project.desc_color}`}>
                {project.desc}
              </p>
            </div>
          </div>
        </React.Fragment>
      ))}
    </div>
  );
};

export default Projects;
