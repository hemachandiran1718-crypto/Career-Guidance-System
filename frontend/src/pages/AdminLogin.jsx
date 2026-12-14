
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ShieldCheck, Mail, Lock, Eye, EyeOff } from "lucide-react";
import axios from "axios";
import "./AdminAuth.css";

const API =
    import.meta.env.VITE_API_BASE_URL || "http://localhost:8080";

function AdminLogin() {
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    const handleLogin = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            const response = await axios.post(
                `${API}/api/admin/login`,
                { email, password }
            );

            localStorage.setItem(
                "admin",
                JSON.stringify(response.data)
            );

            navigate("/admin/dashboard");
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Invalid admin email or password."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="admin-auth-page">
            <form className="admin-auth-card" onSubmit={handleLogin}>
                <div className="admin-auth-icon">
                    <ShieldCheck size={35} />
                </div>

                <h1>Admin Login</h1>
                <p>Sign in to manage CareerGuide</p>

                {error && (
                    <div className="admin-auth-error">
                        {error}
                    </div>
                )}

                <label>Email Address</label>

                <div className="admin-input-group">
                    <Mail size={18} />

                    <input
                        type="email"
                        placeholder="Enter admin email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                </div>

                <label>Password</label>

                <div
                    className="admin-input-group"
                    style={{ position: "relative" }}
                >
                    <Lock size={18} />

                    <input
                        type={showPassword ? "text" : "password"}
                        placeholder="Enter password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        style={{ paddingRight: "45px" }}
                        required
                    />

                    <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        aria-label={
                            showPassword
                                ? "Hide password"
                                : "Show password"
                        }
                        style={{
                            position: "absolute",
                            right: "12px",
                            top: "50%",
                            transform: "translateY(-50%)",
                            background: "transparent",
                            border: "none",
                            cursor: "pointer",
                            display: "flex",
                            alignItems: "center",
                            color: "#64748b"
                        }}
                    >
                        {showPassword
                            ? <EyeOff size={19} />
                            : <Eye size={19} />
                        }
                    </button>
                </div>

                <button type="submit" disabled={loading}>
                    {loading ? "Signing In..." : "Login as Admin"}
                </button>

                <button
                    type="button"
                    className="admin-back-button"
                    onClick={() => navigate("/login")}
                >
                    Back to Student Login
                </button>
            </form>
        </div>
    );
}

export default AdminLogin;
