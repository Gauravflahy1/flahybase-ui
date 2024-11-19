"use server";
export async function login(email, password, userType = "admin") {
    console.log('userType', userType)
    const loginUrl = `${process.env.NEXT_PUBLIC_API_URL}/api/auth/${userType}/login`;

    const response = await fetch(loginUrl, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
    });

    return await response.json();
}
