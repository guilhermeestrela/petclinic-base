import { Link } from 'react-router-dom';

export const Navigation = () => {
  return (
    <nav
      aria-label="Primary navigation"
      className="border-b border-stone-200 bg-white"
    >
      <div className="mx-auto flex w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <Link
          aria-current="page"
          className="border-b-2 border-teal-800 px-1 py-3 text-sm font-medium text-teal-950"
          to="/"
        >
          Home
        </Link>
      </div>
    </nav>
  );
};
