"use server";
export async function login(email, password, userType = "admin") {
    const loginUrl = `${process.env.NEXT_PUBLIC_API_URL}/api/auth/${userType}/login`;

    const response = await fetch(loginUrl, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
    });


    if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || 'Login failed');
    }

    return await response.json();
}
