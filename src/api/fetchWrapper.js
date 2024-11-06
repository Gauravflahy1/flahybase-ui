
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL;

const fetchWrapper = async (url, options = {}) => {
    const fullUrl = `${API_BASE_URL}${url}`;

    const defaultOptions = {
        method: 'GET', // Default method
        headers: {
            'Content-Type': 'application/json',
            // Add any other headers here
            ...options.headers,
        },
    };

    const config = { ...defaultOptions, ...options };

    try {
        const response = await fetch(fullUrl, config);

        // Check if the response is ok (status code in the range 200-299)
        if (!response.ok) {
            // You can customize the error handling
            const error = await response.json();
            throw new Error(error.message || 'Something went wrong');
        }

        // If the response is not a void response (like a POST request), return the JSON
        if (response.status !== 204) {
            return await response.json();
        }

        return null; // For responses like 204 No Content
    } catch (error) {
        console.error('Fetch error:', error);
        throw error; // Re-throw the error for handling in the calling code
    }
};

export default fetchWrapper;
