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
        </nav>
      </header>
      <main className=" container  p-4">
        <Outlet />
      </main>
      <footer className="bg-stone-800 text-center p-2 text-sm">
        © {new Date().getFullYear()} Coded by
        <a href="https://github.com/MpZero"> Gonzalo Gomez</a>
      </footer>
    </div>
  );
}
