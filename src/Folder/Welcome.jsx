import { useNavigate } from "react-router-dom";
import { getToken, removeToken } from "./auth";

export default function Welcome() {
    const navigate = useNavigate();
    const token = getToken();

    const logout = () => {
        removeToken();
        navigate("/", { replace: true });
    };

    return (
        <div style={{ textAlign: "center", marginTop: "80px", fontFamily: "Arial" }}>
            <h2>Welcome</h2>
            <p>You are logged in.</p>
            <p style={{ color: "#666", fontSize: "13px" }}>
                Session token: {token ? `${token.slice(0, 12)}...` : "Unavailable"}
            </p>
            <button
                type="button"
                onClick={logout}
                style={{ padding: "10px 16px", border: "none", borderRadius: "5px", cursor: "pointer" }}
            >
                Logout
            </button>
        </div>
    )
}
