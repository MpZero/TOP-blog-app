import { Outlet } from "react-router";
import { handleLogout } from "../src/api/api";

export default function Layout() {
  const frontendUrl = import.meta.env.VITE_FRONTEND_URL;
  return (
    <div className="bg-stone-900 text-stone-100">
      <header className="bg-stone-800 shadow p-4 flex justify-between items-center">
        <a href={`${frontendUrl}`} className="text-xl font-bold">
          My Blog
        </a>
        <nav className="space-x-4">
          <a href={`${frontendUrl}`} className="hover:text-emerald-400">
            Posts
          </a>

          <a
            href={`${frontendUrl}/login`}
            onClick={() => handleLogout(frontendUrl)}
            className="hover:text-emerald-400"
          >
            Logout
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
