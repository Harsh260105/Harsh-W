const Alert = ({ type, text }) => (
  <div
    role="alert"
    className={`mb-6 border-l-2 px-4 py-3 text-sm ${
      type === "danger" ? "border-red-600 text-red-700 dark:text-red-400" : "border-accent text-ink"
    }`}
  >
    {text}
  </div>
);

export default Alert;
