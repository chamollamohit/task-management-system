import React, { useState } from "react";

function Login({ handleLogin }) {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    

    const submitHandler = (event) => {
        event.preventDefault();
        handleLogin(email, password)
    };
    return (
        // A subtle background color for the whole page
        <div className="flex items-center justify-center h-screen w-screen bg-gray-50">
            {/* The main login card */}
            <div className="w-full max-w-md p-8 space-y-6 bg-white rounded-xl shadow-md">
                {/* Header Section */}
                <div className="text-center">
                    <h1 className="text-3xl font-bold text-gray-900">
                        Welcome Back
                    </h1>
                    <p className="mt-2 text-sm text-gray-600">
                        Please sign in to continue.
                    </p>
                </div>

                <form
                    className="space-y-6"
                    onSubmit={(e) => {
                        submitHandler(e);
                        setEmail("");
                        setPassword("");
                    }}
                >
                    {/* --- Email Input (Original Style Preserved) --- */}
                    <div>
                        <label className="input w-full validator">
                            <svg
                                className="h-[1em] opacity-50"
                                xmlns="http://www.w3.org/2000/svg"
                                viewBox="0 0 24 24"
                            >
                                <g
                                    strokeLinejoin="round"
                                    strokeLinecap="round"
                                    strokeWidth="2.5"
                                    fill="none"
                                    stroke="currentColor"
                                >
                                    <rect
                                        width="20"
                                        height="16"
                                        x="2"
                                        y="4"
                                        rx="2"
                                    ></rect>
                                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
                                </g>
                            </svg>
                            <input
                                type="email"
                                placeholder="mail@site.com"
                                title="Enter your email"
                                required
                                onChange={(e) => setEmail(e.target.value)}
                                className="bg-transparent focus:outline-none w-full "
                            />
                        </label>
                        <div className="validator-hint hidden">
                            Enter valid email address
                        </div>
                    </div>

                    {/* --- Password Input (Original Style Preserved) --- */}
                    <div>
                        <label className="input w-full validator">
                            <svg
                                className="h-[1em] opacity-50"
                                xmlns="http://www.w3.org/2000/svg"
                                viewBox="0 0 24 24"
                            >
                                <g
                                    strokeLinejoin="round"
                                    strokeLinecap="round"
                                    strokeWidth="2.5"
                                    fill="none"
                                    stroke="currentColor"
                                >
                                    <path d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"></path>
                                    <circle
                                        cx="16.5"
                                        cy="7.5"
                                        r=".5"
                                        fill="currentColor"
                                    ></circle>
                                </g>
                            </svg>
                            <input
                                type="password"
                                required
                                placeholder="Password"
                                onChange={(e) => setPassword(e.target.value)}
                                // minLength="8"
                                // pattern="(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}"
                                title="Must be more than 8 characters, including number, lowercase letter, uppercase letter"
                                className="bg-transparent focus:outline-none"
                            />
                        </label>
                        <p className="validator-hint hidden">
                            Must be more than 8 characters, including <br />
                            At least one number <br />
                            At least one lowercase letter <br />
                            At least one uppercase letter
                        </p>
                    </div>

                    {/* Submit Button */}
                    <div>
                        <button
                            type="submit"
                            className="w-full py-3 px-4 font-semibold text-white bg-gray-800 rounded-md hover:bg-gray-900 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-900 transition-colors"
                        >
                            Sign In
                        </button>
                    </div>

                    {/* Footer Links */}
                    <div className="flex items-center justify-center text-sm">
                        <p className="text-gray-600">
                            No account?{" "}
                            <a
                                href="#"
                                className="font-medium text-blue-600 hover:underline"
                            >
                                Sign up
                            </a>
                        </p>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default Login;
