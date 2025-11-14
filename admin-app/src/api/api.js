import { redirect } from "react-router";

export const handleLogout = async (frontendUrl) => {
  try {
    cookieStore.delete("token");
    localStorage.clear();
    return redirect(`${frontendUrl}/login`);
  } catch (err) {
    console.error("Logout failed:", err);
  }
};
