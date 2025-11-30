import { useState } from "react";
import { useNavigate } from "react-router";

const apiUrl = import.meta.env.VITE_API_URL;

export default function Register() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      const response = await fetch(`${apiUrl}/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ username, password }),
      });

      if (response.ok) {
        const data = await response.json();
        console.log(data);
        console.log("Registration successful:", data);
        navigate(`/login`);
      } else {
        console.error("Registration failed:", response.statusText);
      }
    } catch (error) {
      console.error("Network error:", error);
    }
  };
  return (
    <div className="max-w-sm mx-auto mt-16 bg-stone-800 p-4 rounded-xl">
      <h1 className="mb-4 font-bold text-xl">Register</h1>
      <form className=" flex flex-col gap-1" onSubmit={handleSubmit}>
        <label htmlFor="username">Username:</label>
        <input
          type="text"
          id="username"
          value={username}
          required
          onChange={(e) => setUsername(e.target.value)}
          className="bg-white rounded-sm text-black p-0.5"
        />

        <label htmlFor="password">Password:</label>
        <input
          type="password"
          id="password"
          value={password}
          required
          onChange={(e) => setPassword(e.target.value)}
          className="bg-white rounded-sm text-black p-0.5"
        />
        <button
          type="submit"
          className="bg-stone-600 cursor-pointer hover:bg-emerald-600 hover:-translate-y-0.5 transition-all duration-400 ease-in-out p-1 mt-1 rounded"
        >
          Register
        </button>
      </form>
    </div>
  );
}
