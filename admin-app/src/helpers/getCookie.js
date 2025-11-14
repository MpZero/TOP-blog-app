const getCookie = async (name) => {
  const cookies = document.cookie.split(";");
  for (let i = 0; i < cookies.length; i++) {
    let cookie = cookies[i].trim();
    if (cookie.startsWith(name + "=")) {
      console.log(`getcookie`);

      return cookie.substring(name.length + 1, cookie.length);
    }
  }
  return null;
};

export const readCookie = async () => {
  const token = await getCookie("token");
  console.log(token);
  return token;
};
