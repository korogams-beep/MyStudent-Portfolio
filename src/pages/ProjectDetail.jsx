import { useParams, Link } from 'react-router-dom';
import { projects } from '../data/projects';

export default function ProjectDetail() {
  const { id } = useParams(); // id comes in as a string, e.g. "2"

  // find() checks each project until it finds one whose id matches
  // Number(id) converts the string "2" into the number 2 so it can compare properly
  const project = projects.find((p) => p.id === Number(id));

  if (!project) {
    return (
      <div>
        <h1>Project not found</h1>
        <Link to="/projects">Back to Projects</Link>
      </div>
    );
  }

  return (
    <div>
      <h1>{project.title}</h1>
      <p>{project.description}</p>
      <a href={project.link} target="_blank" rel="noreferrer">
        View Project
      </a>
      <br />
      <Link to="/projects">Back to Projects</Link>
    </div>
  );
}