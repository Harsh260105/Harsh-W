import { useRef, useState, useEffect } from "react";
import emailjs from "@emailjs/browser";
import useAlert from "../hooks/useAleart";
import Alert from "../components/Alert";

const info = [
  { title: "Email", value: "harsh.work260@gmail.com", link: "mailto:harsh.work260@gmail.com" },
  { title: "Phone", value: "+91 9723247551", link: "tel:+919723247551" },
  { title: "LinkedIn", value: "harsh-patel-b85303256", link: "https://www.linkedin.com/in/harsh-patel-b85303256/" },
  { title: "GitHub", value: "Harsh260105", link: "https://github.com/Harsh260105" },
];

const field =
  "w-full bg-transparent border-b border-rule py-2.5 text-ink placeholder:text-muted/70 focus:border-accent focus:outline-none transition-colors";

const Contact = () => {
  const formRef = useRef(null);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [isLoading, setIsLoading] = useState(false);
  const { alert, showAlert, hideAlert } = useAlert();

  useEffect(() => {
    if (alert.show) window.scrollTo({ top: 0, behavior: "smooth" });
  }, [alert.show]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);

    emailjs
      .send(
        import.meta.env.VITE_APP_EMAILJS_SEVICE_ID,
        import.meta.env.VITE_APP_EMAILJS_TEMPLATE_ID,
        {
          from_name: form.name,
          to_name: "Harsh",
          from_email: form.email,
          to_email: "harsh.work260@gmail.com",
          message: form.message,
        },
        import.meta.env.VITE_APP_EMAILJS_PUBLIC_KEY
      )
      .then(() => {
        setIsLoading(false);
        showAlert({ show: true, text: "Message sent successfully!", type: "success" });
        setTimeout(() => {
          hideAlert(false);
          setForm({ name: "", email: "", message: "" });
        }, 2000);
      })
      .catch((error) => {
        setIsLoading(false);
        console.log(error);
        showAlert({ show: true, text: "I didn't receive your message!", type: "danger" });
      });
  };

  return (
    <div className="wrap pt-16 md:pt-24">
      {alert.show && <Alert {...alert} />}
      <p className="label mb-4">Contact</p>
      <h1 className="text-4xl md:text-6xl max-w-[18ch]">Let's talk.</h1>
      <p className="mt-6 max-w-[56ch] text-lg text-muted">
        Have a question, an idea, or want to talk about something I've built? Send a note, or reach me directly below.
      </p>

      <div className="mt-16 grid md:grid-cols-[260px_1fr] gap-12 md:gap-16 border-t border-rule pt-12">
        <dl className="space-y-6">
          {info.map((i) => (
            <div key={i.title}>
              <dt className="label">{i.title}</dt>
              <dd className="mt-1 break-words">
                <a href={i.link} className="link" {...(i.link.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                  {i.value}
                </a>
              </dd>
            </div>
          ))}
          <div>
            <dt className="label">Based in</dt>
            <dd className="mt-1">Gujarat, India</dd>
          </div>
        </dl>

        <form ref={formRef} onSubmit={handleSubmit} className="space-y-8">
          <div>
            <label htmlFor="name" className="label">Name</label>
            <input id="name" type="text" name="name" value={form.name} onChange={handleChange} required className={field} placeholder="Your name" autoComplete="name" />
          </div>
          <div>
            <label htmlFor="email" className="label">Email</label>
            <input id="email" type="email" name="email" value={form.email} onChange={handleChange} required className={field} placeholder="you@company.com" autoComplete="email" />
          </div>
          <div>
            <label htmlFor="message" className="label">Message</label>
            <textarea id="message" name="message" value={form.message} onChange={handleChange} required rows={5} className={`${field} resize-none`} placeholder="A question, an idea, or just a hello." />
          </div>
          <button type="submit" disabled={isLoading} className="btn btn-solid disabled:opacity-50 disabled:cursor-not-allowed">
            {isLoading ? "Sending…" : "Send message"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Contact;
