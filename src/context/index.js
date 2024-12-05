'use client'
const { createContext, useState, useContext, useEffect } = require("react");

const AppContext = createContext();

export const AppContextWrapper = ({ children }) => {
    const [authData, setAuthData] = useState({
        authSecret: '',
        qrCodeDataUrl: '',
        email: ''
    })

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
    }, [authData.authSecret, authData.qrCodeDataUrl, authData.email]);

    return (
        <AppContext.Provider value={{
            authData,
            setAuthData,
        }}>
            {children}
        </AppContext.Provider>
    )
}

export const useAppContext = () => useContext(AppContext);
