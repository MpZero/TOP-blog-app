const apiUrl = import.meta.env.VITE_API_URL;
const token = localStorage.getItem("token");

const postComment = async (message, id) => {
  try {
    const response = await fetch(`${apiUrl}/posts/${id}/comment`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ content: message }),
    });

    if (response.ok) {
      const data = await response.json();
      return data;
    } else {
      throw new Error(`Failed to create comment ${response.statusText}`);
    }
  } catch (error) {
    console.error("Network error:", error);
  }
};

const updateComment = async (newComment, cid, id) => {
  try {
    const response = await fetch(`${apiUrl}/posts/${id}/comment/${cid}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ content: newComment }),
    });

    if (response.ok) {
      const data = await response.json();
      return data;
    } else {
      throw new Error(`Failed to update comment ${response.statusText}`);
    }
  } catch (error) {
    console.error("Network error:", error);
  }
};

const deleteComment = async (id, cid) => {
  try {
    const response = await fetch(`${apiUrl}/posts/${id}/comment/${cid}`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });
    if (response.ok) {
      const data = await response.json();
      return data;
    } else {
      throw new Error(`Failed to delete comment ${response.statusText}`);
    }
  } catch (error) {
    console.error("Network error:", error);
  }
};

const handleDeletePost = async (id) => {
  try {
    const response = await fetch(`${apiUrl}/posts/${id}`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });
    if (response.ok) {
      window.location.href = "http://localhost:5173";
    } else {
      throw new Error(`Failed to delete post ${response.statusText}`);
    }
  } catch (error) {
    console.error("Network error:", error);
  }
};

const logout = async () => {
  try {
    cookieStore.delete("token");
    localStorage.clear();
  } catch (error) {
    console.error("Logout failed:", error);
  }
};

export { postComment, updateComment, deleteComment, handleDeletePost, logout };
