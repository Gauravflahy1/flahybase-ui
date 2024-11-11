"use server";
export async function login(username, password, login_type) {
    const loginUrl = `${process.env.NEXT_PUBLIC_API_URL}/api/auth/user/login`;

    const response = await fetch(loginUrl, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ username, password, login_type }),
    });

    return await response.json();
}
