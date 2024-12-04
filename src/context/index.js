'use client'
const { createContext, useState, useContext } = require("react");

const AppContext = createContext();

export const AppContextWrapper = ({ children }) => {
    const [authSecret, setAuthSecret] = useState('');
    return (
        <AppContext.Provider value={{
            authSecret,
            setAuthSecret
        }}>
            {children}
        </AppContext.Provider>
    )
}

export const useAppContext = () => useContext(AppContext);
