import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div>
      <h1>Hi, I'm Brent Harold R. Gamalo</h1>
      <p>I'm a computer science student and a student wants to learns in app development</p>
      <Link to="/projects">See MY PROJECTS</Link>
    </div>
  );
}