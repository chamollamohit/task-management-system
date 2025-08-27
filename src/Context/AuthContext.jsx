import React, { createContext, useEffect, useState } from "react";
import { getLocalStorage, setLocalStorage } from "../Utils/localStorage";

export const authContext = createContext();

function AuthContextProvider({ children }) {
    const [userData, setUserData] = useState(null);

    useEffect(() => {
        const storedData = getLocalStorage();
        if (!storedData.employeData && !storedData.adminData) {
            setLocalStorage();
        }
    }, []);

    useEffect(() => {
        const { employeData, adminData } = getLocalStorage();
        setUserData({ employeData, adminData });
    }, []);

    return (
        <authContext.Provider value={{ userData, setUserData }}>
            {children}
        </authContext.Provider>
    );
}

export default AuthContextProvider;
