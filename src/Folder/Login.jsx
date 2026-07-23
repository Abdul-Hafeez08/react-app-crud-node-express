import { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import { saveToken } from "./auth";

function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const navigate = useNavigate();

    const loginUser = async (e) => {
        e.preventDefault();

        try {
            const response = await axios.post("http://localhost:3000/login", {
                email,
                password,
            });

            if (!saveToken(response.data.token)) {
                throw new Error("Login succeeded but no token was returned.");
            }

            alert(response.data.message);

            navigate("/welcome");

        } catch (error) {
            alert(error.response?.data?.message || error.message || "Something went wrong");
        }
    };

    return (
        <div
            style={{
                width: "380px",
                margin: "80px auto",
                padding: "30px",
                border: "1px solid #ddd",
                borderRadius: "10px",
                boxShadow: "0 0 10px rgba(0,0,0,0.1)",
                textAlign: "center",
                fontFamily: "Arial",
            }}
        >
            <h2 style={{ marginBottom: "20px" }}>Login</h2>

            <form onSubmit={loginUser}>
                <input
                    type="email"
                    placeholder="Enter Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    style={{
                        width: "100%",
                        padding: "10px",
                        marginBottom: "15px",
                        border: "1px solid #ccc",
                        borderRadius: "5px",
                        boxSizing: "border-box",
                    }}
                />

                <input
                    type="password"
                    placeholder="Enter Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    style={{
                        width: "100%",
                        padding: "10px",
                        marginBottom: "20px",
                        border: "1px solid #ccc",
                        borderRadius: "5px",
                        boxSizing: "border-box",
                    }}
                />

                <button
                    type="submit"
                    style={{
                        width: "100%",
                        padding: "12px",
                        backgroundColor: "#007bff",
                        color: "#fff",
                        border: "none",
                        borderRadius: "5px",
                        cursor: "pointer",
                        fontSize: "16px",
                    }}
                >
                    Login
                </button>
            </form>

            <p style={{ marginTop: "20px" }}>
                Don't have an account?{" "}
                <Link
                    to="/register"
                    style={{
                        textDecoration: "none",
                        color: "#007bff",
                        fontWeight: "bold",
                    }}
                >
                    Register
                </Link>
            </p>
        </div>
    );
}

export default Login;
