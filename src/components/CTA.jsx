import { Link } from "react-router-dom";

const CTA = () => (
  <section className="wrap" aria-labelledby="cta">
    <div className="border-t border-rule py-16">
      <h2 id="cta" className="text-3xl md:text-4xl max-w-[20ch]">Like what you see? Let's talk.</h2>
      <p className="mt-4 text-muted max-w-[56ch]">
        Questions about a project, an idea, or just a hello are all welcome.
      </p>
      <Link to="/contact" className="btn btn-solid mt-8">Get in touch</Link>
    </div>
  </section>
);

export default CTA;
