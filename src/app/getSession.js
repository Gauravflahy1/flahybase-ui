
// import { verify } from 'jsonwebtoken';


const SECRET = process.env.JWT_SECRET; // Your secret for JWT

export async function getSession(token) {
    // Get the token from cookies

    if (!token) {
        return null; // No token found, user is not logged in
    }

    try {
        // Verify the token
        const decoded = verify(token, SECRET);
        // return { userId: decoded.id, userType: decoded.userType }; // Return user info
        return { userId: 100, userType: "Admin" }; // Return user info
    } catch (error) {
        console.error('Session verification failed:', error);
        return null; // Token is invalid
    }
}
