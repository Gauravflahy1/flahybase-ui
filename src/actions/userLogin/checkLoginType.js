"use server";
export async function checkLoginType(reportIdOrPhone) {
  const loginTypeCheckUrl = `${process.env.NEXT_PUBLIC_API_URL}/api/auth/user/login/check-type`;
  try {
    const response = await fetch(loginTypeCheckUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ login_id: reportIdOrPhone }),
    });
    const data = await response.json();
    return data;
  } catch (error) {
    console.log({ error });
  }
}
