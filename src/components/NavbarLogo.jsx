import { NavLink } from "react-router-dom"; // Assuming you use react-router-dom

// A simple code icon for the back of the card
const CodeIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth={2.5}
    stroke="currentColor"
    className="w-6 h-6 text-white"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25"
    />
  </svg>
);


const NavbarLogo = () => {
  return (
    <NavLink to="/" className="group flex items-center space-x-2" style={{ perspective: '1000px' }}>
      {/* The container for the 3D flip effect */}
      <div
        className="relative w-10 h-10 rounded-xl shadow-lg transition-transform duration-500 ease-in-out group-hover:[transform:rotateY(180deg)]"
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* Front Face: Your Initials */}
        <div
          className="absolute w-full h-full bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center group-hover:shadow-xl transition-shadow duration-300"
          style={{ backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' }}
        >
          <span className="text-white font-bold text-lg">HP</span>
        </div>

        {/* Back Face: The Icon */}
        <div
          className="absolute w-full h-full bg-gradient-to-br from-gray-800 to-slate-900 rounded-xl flex items-center justify-center"
          style={{ backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
        >
          <CodeIcon />
        </div>
      </div>

      {/* Your Name */}
      <span className="text-xl font-bold bg-gradient-to-r from-gray-900 to-blue-800 dark:from-white dark:to-blue-200 bg-clip-text text-transparent">
        Harsh Patel
      </span>
    </NavLink>
  );
};

export default NavbarLogo;