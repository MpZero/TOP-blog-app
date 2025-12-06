import { useEffect, useState } from "react";
import { Outlet } from "react-router";
import { readCookie } from "../src/helpers/getCookie";
import { jwtDecode } from "jwt-decode";

export default function ReqAuth() {
  const [isAuthorized, setIsAuthorized] = useState(null);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const token = await readCookie();

        if (!token) {
          setIsAuthorized(false);
          return;
        }

        const decoded = jwtDecode(token);
        const user = decoded.user;
        if (user && user.role === "admin") {
          setIsAuthorized(true);
        } else {
          setIsAuthorized(false);
        }
      } catch (error) {
        console.error("Error decoding token:", error);
        setIsAuthorized(false);
      }
    };

    checkAuth();
  }, []);

  if (isAuthorized === null) {
    return <div>Loading...</div>;
  }

  if (isAuthorized === false) {
    return (window.location.href = "http://localhost:5173");
  }

  return <Outlet />;
}
