"use server";
export async function verify2fa(code) {
    const loginTypeCheckUrl = `${process.env.NEXT_PUBLIC_API_URL}/api/auth/verify-2fa-code`;

    const response = await fetch(loginTypeCheckUrl, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ code , email: 'flahybaseadmin@yopmail.com'}),
    });
    const data = await response.json();
    return data;
}