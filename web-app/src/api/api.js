const apiUrl = import.meta.env.VITE_API_URL;
const token = localStorage.getItem("token");

const handlePostComment = async (event, message, id) => {
  event.preventDefault();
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
      console.log("Comment posted successfully:", data);
    } else {
      console.error("comment failed:", response.statusText);
    }
  } catch (error) {
    console.error("Network error:", error);
  }
};

const handleUpdateComment = async (updateComment, cid, id) => {
  try {
    const response = await fetch(`${apiUrl}/posts/${id}/comment/${cid}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ content: updateComment }),
    });

    if (response.ok) {
      const data = await response.json();
      console.log("Comment updated successfully:", data);
    } else {
      console.log("Failed to update comment", response.statusText);
    }
  } catch (error) {
    console.error("Network error:", error);
  }
};

const handleDeleteComment = async (id, cid) => {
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
      console.log("Comment deleted successfully:", data);
    } else {
      console.error("Failed to delete comment:", response.statusText);
    }
  } catch (error) {
    console.error("Network error:", error);
  }
};

const handleDeletePost = async (id) => {
  console.log(`delete post `, id);

  try {
    const response = await fetch(`${apiUrl}/posts/${id}`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });
    if (response.ok) {
      console.log("Post deleted");
    } else {
      console.error("Failed to delete post:", response.statusText);
    }
  } catch (error) {
    console.log(error);
  }
};

const handleLogout = async () => {
  try {
    cookieStore.delete("token");
    localStorage.clear();
    console.log(`localStorage cleared`); // WORKS
  } catch (err) {
    console.error("Logout failed:", err);
  }
};

export {
  handlePostComment,
  handleUpdateComment,
  handleDeleteComment,
  handleDeletePost,
  handleLogout,
};
