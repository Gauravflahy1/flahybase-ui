"use server";
export async function login(username, password, loginType) {
    const loginUrl = `${process.env.NEXT_PUBLIC_API_URL}/api/auth/user/login`;

    const response = await fetch(loginUrl, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ username, password, loginType }),
    });

    return await response.json();
}
