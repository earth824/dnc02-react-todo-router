import { NavLink } from 'react-router';

export default function Header() {
  return (
    <header className="bg-green-200 px-4 py-2 flex justify-between items-center">
      <NavLink to="/">Logo</NavLink>
      <nav className="flex gap-2">
        <NavLink
          to="/"
          className={({ isActive }) => isActive && 'bg-green-300'}
        >
          List
        </NavLink>
        <NavLink
          to="/create"
          className={({ isActive }) => isActive && 'bg-green-300'}
        >
          Create
        </NavLink>
      </nav>
    </header>
  );
}
