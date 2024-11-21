// Utility for handling storage operations

const storageUtils = {
    // Set an item in localStorage
    setLocalStorage(key, value) {
        if (!key) throw new Error("Key is required for localStorage.");
        localStorage.setItem(key, JSON.stringify(value));
    },

    // Get an item from localStorage
    getLocalStorage(key) {
        if (!key) throw new Error("Key is required for localStorage.");
        const item = localStorage.getItem(key);
        return item ? JSON.parse(item) : null;
    },

    // Remove an item from localStorage
    removeLocalStorage(key) {
        if (!key) throw new Error("Key is required for localStorage.");
        localStorage.removeItem(key);
    },

    // Set an item in sessionStorage
    setSessionStorage(key, value) {
        if (!key) throw new Error("Key is required for sessionStorage.");
        sessionStorage.setItem(key, JSON.stringify(value));
    },

    // Get an item from sessionStorage
    getSessionStorage(key) {
        if (!key) throw new Error("Key is required for sessionStorage.");
        const item = sessionStorage.getItem(key);
        return item ? JSON.parse(item) : null;
    },

    // Remove an item from sessionStorage
    removeSessionStorage(key) {
        if (!key) throw new Error("Key is required for sessionStorage.");
        sessionStorage.removeItem(key);
    },

    // // Set a cookie
    // setCookie(name, value, days = 7) {
    //     const date = new Date();
    //     date.setTime(date.getTime() + days * 24 * 60 * 60 * 1000);
    //     document.cookie = `${name}=${encodeURIComponent(value)};expires=${date.toUTCString()};path=/`;
    // },

    // // Get a cookie by name
    // getCookie(name) {
    //     const cookies = document.cookie.split("; ").reduce((acc, cookie) => {
    //         const [key, val] = cookie.split("=");
    //         acc[key] = decodeURIComponent(val);
    //         return acc;
    //     }, {});
    //     return cookies[name] || null;
    // },

    // // Delete a cookie by name
    // deleteCookie(name) {
    //     document.cookie = `${name}=;expires=Thu, 01 Jan 1970 00:00:00 UTC;path=/`;
    // },
};

export default storageUtils;
