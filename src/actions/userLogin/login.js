"use server";
export async function login(username, password, password_type) {
  const loginUrl = `${process.env.NEXT_PUBLIC_API_URL}/api/auth/user/login`;

  const response = await fetch(loginUrl, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "ngrok-skip-browser-warning": "69420",
      // Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ username, password, password_type }),
  });

  return await response.json();
}
