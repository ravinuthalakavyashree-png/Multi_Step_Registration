const BASE_URL = "http://localhost:8000/authservice";

export const loginRequest = async (email, password) => {
  const response = await fetch(`${BASE_URL}/signin`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      username: email,
      password: password,
    }),
  });

  const data = await response.json();

  if (data.code !== 200) {
    throw new Error(data.message || "Invalid Credentials");
  }

  return data;
};