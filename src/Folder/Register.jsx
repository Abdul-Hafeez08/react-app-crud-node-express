import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { saveToken } from "./auth";

function Register() {
    const navigate = useNavigate();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const registerUser = async (e) => {
        e.preventDefault();

        try {
            const response = await axios.post("http://localhost:3000/register", {
                name,
                email,
                password
            });

            alert(response.data.message);

            // Some APIs return a token immediately after registration. When they do,
            // keep the user signed in; otherwise, send them to the login screen.
            navigate(saveToken(response.data.token) ? "/welcome" : "/");

        } catch (error) {
            alert(error.response?.data?.message || error.message || "Something went wrong");
        }
    };

    return (
        <div
            style={{
                width: "350px",
                margin: "80px auto",
                padding: "25px",
                border: "1px solid #ddd",
                borderRadius: "10px",
                boxShadow: "0 0 10px rgba(0,0,0,0.1)",
                textAlign: "center",
                fontFamily: "Arial"
            }}
        >
            <h1>Register</h1>

            <form onSubmit={registerUser}>

                <input
                    type="text"
                    placeholder="Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    style={{
                        width: "100%",
                        padding: "10px",
                        marginBottom: "15px"
                    }}
                />

                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    style={{
                        width: "100%",
                        padding: "10px",
                        marginBottom: "15px"
                    }}
                />

                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    style={{
                        width: "100%",
                        padding: "10px",
                        marginBottom: "20px"
                    }}
                />

                <button
                    type="submit"
                    style={{
                        width: "100%",
                        padding: "10px",
                        background: "#007bff",
                        color: "#fff",
                        border: "none",
                        cursor: "pointer"
                    }}
                >
                    Register
                </button>

            </form>

            <p style={{ marginTop: "20px" }}>
                Already have an account?{" "}
                <Link to="/">Login</Link>
            </p>
        </div>
    );
}

export default Register;
