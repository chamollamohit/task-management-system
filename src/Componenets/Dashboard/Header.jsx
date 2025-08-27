import React, { useEffect } from "react";

function Header({ data, user }) {
    const logOut = () => {
        localStorage.removeItem("loggedInUser", "");
        user.setUser('')
        
    };

    return (
        <div className="fixed top-0 left-0 w-full bg-gray-50 shadow-md z-50 py-4 px-6 flex items-center justify-between">
            <div>
                <h1 className="text-2xl font-normal text-gray-700">
                    Hello
                    <br />
                    <span className="text-3xl font-bold text-gray-900">
                        {data.firstName} 👋
                    </span>
                </h1>
            </div>
            <button
                onClick={logOut}
                className="py-2 px-4 font-semibold text-white bg-gray-800 rounded-md hover:bg-gray-900 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-900 transition-colors"
            >
                Log Out
            </button>
        </div>
    );
}

export default Header;
