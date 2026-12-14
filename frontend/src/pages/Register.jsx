
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import {
    GraduationCap,
    User,
    Mail,
    Lock,
    BookOpen,
    Calendar,
    Eye,
    EyeOff
} from "lucide-react";
import "./Auth.css";

const API =
    import.meta.env.VITE_API_BASE_URL || "http://localhost:8080";

function Register() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        fullName: "",
        email: "",
        password: "",
        education: "",
        graduationYear: ""
    });

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleRegister = async (e) => {
        e.preventDefault();

        try {
            setLoading(true);
            setError("");
            setSuccess("");

            const response = await axios.post(
                `${API}/api/auth/register`,
                {
                    ...formData,
                    graduationYear: Number(formData.graduationYear)
                }
            );

            setSuccess(
                `Registration successful! Your Student ID is ${response.data.studentId}.`
            );

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Registration failed. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-page">
            <div className="auth-card">

                <div className="auth-logo">
                    <GraduationCap size={40} />
                </div>

                <h1>Create Account</h1>
                <p>Join our Career Guidance System</p>

                <form onSubmit={handleRegister}>

                    <label>Full Name</label>
                    <div className="auth-input">
                        <User size={18} />
                        <input
                            type="text"
                            name="fullName"
                            placeholder="Enter your full name"
                            value={formData.fullName}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <label>Email Address</label>
                    <div className="auth-input">
                        <Mail size={18} />
                        <input
                            type="email"
                            name="email"
                            placeholder="Enter your email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <label>Password</label>
                    <div
                        className="auth-input"
                        style={{ position: "relative" }}
                    >
                        <Lock size={18} />
                        <input
                            type={showPassword ? "text" : "password"}
                            name="password"
                            placeholder="Create a password"
                            value={formData.password}
                            onChange={handleChange}
                            minLength={8}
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

                    <label>Education</label>
                    <div className="auth-input">
                        <BookOpen size={18} />
                        <input
                            type="text"
                            name="education"
                            placeholder="e.g. B.Tech AI and Data Science"
                            value={formData.education}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <label>Graduation Year</label>
                    <div className="auth-input">
                        <Calendar size={18} />
                        <input
                            type="number"
                            name="graduationYear"
                            placeholder="e.g. 2028"
                            value={formData.graduationYear}
                            onChange={handleChange}
                            min="2020"
                            max="2100"
                            required
                        />
                    </div>

                    {error && (
                        <div className="auth-error">{error}</div>
                    )}

                    {success && (
                        <div className="auth-success">{success}</div>
                    )}

                    <button
                        type="submit"
                        className="auth-button"
                        disabled={loading || Boolean(success)}
                    >
                        {loading ? "Creating Account..." : "Register"}
                    </button>

                </form>

                <p className="auth-switch">
                    Already have an account?
                    <span onClick={() => navigate("/login")}>
                        Login
                    </span>
                </p>

            </div>
        </div>
    );
}

export default Register;
