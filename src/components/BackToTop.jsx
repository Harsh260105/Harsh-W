import { useState, useEffect } from "react";
import { FaArrowUp } from "react-icons/fa";

const BackToTop = () => {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  if (!visible) return null;
  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="fixed bottom-6 right-6 z-40 h-10 w-10 rounded-full border border-rule bg-paper text-ink hover:border-accent hover:text-accent flex items-center justify-center"
      aria-label="Back to top"
    >
      <FaArrowUp className="w-3.5 h-3.5" />
    </button>
  );
};

export default BackToTop;
