import { Outlet } from "react-router";
import { handleLogout } from "../src/api/api";

export default function Layout() {
  const frontendUrl = import.meta.env.VITE_FRONTEND_URL;
  return (
    <div className="bg-stone-900 text-stone-100 text-base sm:text-lg md:text-xl">
      <header className="bg-stone-800 shadow p-2 flex  border-b-2 border-stone-700 justify-between items-center ">
        <a href={`${frontendUrl}`} className=" font-bold">
          My Blog
        </a>
        <nav className="flex gap-6">
          <a href={`${frontendUrl}`} className="hover:text-emerald-400">
            Posts
          </a>

          <a
            href={`${frontendUrl}/login`}
            onClick={() => handleLogout(frontendUrl)}
            className="text-red-500 hover:text-red-400 cursor-pointer"
          >
            Logout
          </a>
        </nav>
      </header>
      <main className="p-2 min-h-dvh">
        <Outlet />
      </main>
      <footer className="bg-stone-800 text-center p-2 text-xs sticky bottom-0 border-t-2 border-stone-700 ">
        © {new Date().getFullYear()} Coded by
        <a
          href="https://github.com/MpZero"
          className="text-emerald-500 hover:text-emerald-300"
        >
          {" "}
          Gonzalo Gomez
        </a>
      </footer>
    </div>
  );
}
