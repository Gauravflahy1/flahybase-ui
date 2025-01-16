'use client'

import CircularProgressLoader from "@/ui/loaders/CircularProgress";

const { createContext, useState, useContext, useEffect } = require("react");

const AppContext = createContext();

export const AppContextWrapper = ({ children }) => {
    const [authData, setAuthData] = useState({
        authSecret: '',
        qrCodeDataUrl: '',
        email: ''
    })
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        setLoading(true);
        const timer = setTimeout(() => setLoading(false), 1000); // Simulate loading time
        return () => clearTimeout(timer);
    }, []);

    // Load data from sessionStorage when the app initializes
    useEffect(() => {
        const authSecret = sessionStorage.getItem('authSecret');
        const qrCodeDataUrl = sessionStorage.getItem('qrCodeDataUrl');
        const email = sessionStorage.getItem('email');

        if (email && qrCodeDataUrl && authSecret) setAuthData({
            authSecret,
            qrCodeDataUrl,
            email
        });
    }, []);

    // Save to sessionStorage whenever the state changes
    useEffect(() => {
        if (authData.authSecret) sessionStorage.setItem('authSecret', authData.authSecret);
        if (authData.qrCodeDataUrl) sessionStorage.setItem('qrCodeDataUrl', authData.qrCodeDataUrl);
        if (authData.email) sessionStorage.setItem('email', authData.email);

        // If authData is empty, clear everything
        if (Object.keys(authData).length === 0) {
            sessionStorage.removeItem('authSecret');
            sessionStorage.removeItem('qrCodeDataUrl');
            sessionStorage.removeItem('email');
        }

    }, [authData]);

    return (
        <AppContext.Provider value={{
            authData,
            setAuthData,
        }}>
            {loading && <CircularProgressLoader color="green" />}
            {children}
        </AppContext.Provider>
    )
}

export const useAppContext = () => useContext(AppContext);
