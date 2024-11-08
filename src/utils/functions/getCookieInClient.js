export const getCookieInClient = (name) => {
    // Split the cookie string into individual cookies
    const cookies = document.cookie.split(';');

    // Iterate over cookies and find the one matching the name exactly
    for (let cookie of cookies) {
        // Trim spaces and check if the cookie name exactly matches
        cookie = cookie.trim();
        if (cookie.substring(0, name.length + 1) === name + '=') {
            return cookie.substring(name.length + 1); // Return the cookie value
        }
    }

    return null; // Return null if the cookie is not found
};
