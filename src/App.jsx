import React, { useContext, useEffect, useState } from "react";
import { AdminDashboard, EmployeDashboard, Login } from "./Componenets/";
import { setLocalStorage } from "./Utils/localStorage";
import { authContext } from "./Context/AuthContext";

function App() {
    const { userData: authData } = useContext(authContext);
    const [user, setUser] = useState(null);
    const [loggedInUserData, setLoggedInUserData] = useState(null);


    useEffect(() => {
        if (authData) {
            const loggedInUser = JSON.parse(
                localStorage.getItem("loggedInUser")
            );
            if (loggedInUser) {
                setUser(loggedInUser.role);
                setLoggedInUserData(loggedInUser.data);
            }
            
        }
    }, [authData]);

    const handleLogin = (email, password) => {
        if (
            authData &&
            authData.adminData.find(
                (e) => email === e.email && password === e.password
            )
        ) {
            const admin = authData.adminData.find(
                (e) => email === e.email && password === e.password
            );
            setUser("admin");
            setLoggedInUserData(admin);
            localStorage.setItem(
                "loggedInUser",
                JSON.stringify({ role: "admin", data: admin })
            );
        } else if (
            authData &&
            authData.employeData.find(
                (e) => email === e.email && password === e.password
            )
        ) {
            const employee = authData.employeData.find(
                (e) => email === e.email && password === e.password
            );
            setUser("employee");
            setLoggedInUserData(employee);
            localStorage.setItem(
                "loggedInUser",
                JSON.stringify({ role: "employee", data: employee })
            );
        } else {
            alert("Invalid Credentials");
        }
    };


    return (
        <>
            {!user ? <Login handleLogin={handleLogin} /> : ""}
            {user === "admin" ? (
                <AdminDashboard
                    user={{user, setUser}}
                    data={loggedInUserData}
                />
            ) : user === "employee" ? (
                <EmployeDashboard
                    user={{user, setUser}}
                    data={loggedInUserData}
                />
            ) : null}
        </>
    );
}

export default App;
