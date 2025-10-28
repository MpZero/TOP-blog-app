import { Link, Outlet } from "react-router";
import { handleLogout } from "../src/api/api";

export default function Layout() {
  const admin_app_url = "http://localhost:5174/login";
  return (
    <div className="bg-stone-900 text-stone-100">
      <header className="bg-stone-800 shadow p-4 flex justify-between items-center">
        <Link to="/" className="text-xl font-bold">
          My Blog
        </Link>
        <nav className="space-x-4">
          <Link to="/" className="hover:text-emerald-400">
            Posts
          </Link>
          <Link to="/login" className="hover:text-emerald-400">
            Login
          </Link>
          <Link to="/register" className="hover:text-emerald-400">
            Register
          </Link>
          <button
            onClick={() => handleLogout()}
            className="hover:text-emerald-400"
          >
            Logout
          </button>

          <a
            href={admin_app_url}
            className="text-stone-400 hover:text-red-400 text-sm"
            target="_blank"
            rel="noopener noreferrer"
          >
            Admin
          </a>
        </nav>
      </header>
      <main className=" container  p-4">
        <Outlet />
      </main>
      <footer className="bg-stone-800 text-center p-2 text-sm">
        © {new Date().getFullYear()} Coded by
        <a href="https://github.com/MpZero">Gonzalo Gomez</a>
      </footer>
    </div>
  );
}
