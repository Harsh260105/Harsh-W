import { Link } from "react-router-dom";

const NotFound = () => (
  <div className="wrap pt-16 md:pt-24">
    <p className="label mb-4">404</p>
    <h1 className="text-4xl md:text-6xl max-w-[18ch]">There's nothing here.</h1>
    <p className="mt-6 text-lg text-muted">This page doesn't exist or has moved.</p>
    <div className="mt-10 flex flex-wrap gap-3">
      <Link to="/" className="btn btn-solid">Go home</Link>
      <Link to="/projects" className="btn btn-ghost">See projects</Link>
    </div>
  </div>
);

export default NotFound;
