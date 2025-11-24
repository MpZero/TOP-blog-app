import { Link, Outlet } from "react-router";
import { logout } from "../src/api/api";
import { useNavigate } from "react-router";

export default function Layout() {
  const navigate = useNavigate();

  const handleLogout = () => {
    try {
      logout();
      navigate("/login");
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <div className="bg-stone-900 text-stone-100 ">
      <header className="bg-stone-800 shadow p-2 flex   text-xs">
        <Link to="/" className=" font-bold p-1">
          My Blog
        </Link>
        <nav className=" flex flex-1 justify-around items-center">
          {/* <Link to="/" className="hover:text-emerald-400">
            Posts
          </Link> */}
          <Link to="/login" className="hover:text-emerald-400">
            Login
          </Link>
          <Link to="/register" className="hover:text-emerald-400">
            Register
          </Link>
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
