import { Link, Outlet } from "react-router";
import { logout } from "../src/api/api";
import { useNavigate } from "react-router";

export default function Layout() {
  const user = localStorage.getItem("username");

  const navigate = useNavigate();

  const handleLogout = () => {
    try {
      logout();
      navigate("/login");
    } catch (error) {
      console.error(`Couldn't logout: ${error}`);
    }
  };
  return (
    <div className="bg-stone-900 text-stone-100 text-base sm:text-lg md:text-xl ">
      <header className="bg-stone-800 shadow p-2 flex  border-b-2 border-stone-700 justify-between items-center ">
        <Link to="/" className=" font-bold ">
          My Blog
        </Link>
        <nav className=" flex gap-6 mr-2">
          {!user ? (
            <>
              <Link to="/login" className="hover:text-emerald-400">
                Login
              </Link>
              <Link to="/register" className="hover:text-emerald-400">
                Register
              </Link>
            </>
          ) : null}

          <button
            onClick={() => handleLogout()}
            className="text-red-500 hover:text-red-400 cursor-pointer"
          >
            Logout
          </button>
        </nav>
      </header>
      <main className="p-2 min-h-dvh ">
        <Outlet />
      </main>
      <footer className="bg-stone-800 text-center p-2  sticky bottom-0 border-t-2 border-stone-700 ">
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
