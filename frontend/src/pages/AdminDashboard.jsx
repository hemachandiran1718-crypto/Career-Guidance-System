
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    Users,
    BriefcaseBusiness,
    FileText,
    ShieldCheck,
    LogOut,
    CheckCircle,
    Clock,
    XCircle,
    UserCheck,
    TrendingUp
} from "lucide-react";
import axios from "axios";

const API = `${import.meta.env.VITE_API_BASE_URL || "http://localhost:8080"}/api`;

function AdminDashboard() {
    const navigate = useNavigate();

    const [admin, setAdmin] = useState(null);

    const [stats, setStats] = useState({
        totalStudents: 0,
        totalJobs: 0,
        totalApplications: 0,
        totalAdmins: 0
    });

    const [applications, setApplications] = useState([]);
    const [students, setStudents] = useState([]);
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const savedAdmin = localStorage.getItem("admin");

        if (!savedAdmin) {
            navigate("/admin/login");
            return;
        }

        setAdmin(JSON.parse(savedAdmin));

        const loadDashboard = async () => {
            try {
                const [
                    dashboardResponse,
                    applicationResponse,
                    studentResponse,
                    jobResponse
                ] = await Promise.all([
                    axios.get(`${API}/admin/dashboard`),
                    axios.get(`${API}/applications`),
                    axios.get(`${API}/students`),
                    axios.get(`${API}/jobs`)
                ]);

                setStats(dashboardResponse.data);
                setApplications(applicationResponse.data);
                setStudents(studentResponse.data);
                setJobs(jobResponse.data);

            } catch (error) {
                console.error("Dashboard error:", error);
            } finally {
                setLoading(false);
            }
        };

        loadDashboard();
    }, [navigate]);

    const handleLogout = () => {
        localStorage.removeItem("admin");
        navigate("/admin/login");
    };

    if (!admin) return null;

    const getCount = (status) =>
        applications.filter(
            app => app.applicationStatus === status
        ).length;

    const overviewCards = [
        {
            title: "Total Students",
            value: stats.totalStudents,
            icon: Users
        },
        {
            title: "Total Jobs",
            value: stats.totalJobs,
            icon: BriefcaseBusiness
        },
        {
            title: "Total Applications",
            value: stats.totalApplications,
            icon: FileText
        },
        {
            title: "Total Admins",
            value: stats.totalAdmins,
            icon: ShieldCheck
        }
    ];

    const statusCards = [
        {
            title: "Applied",
            value: getCount("Applied"),
            icon: Clock,
            color: "#2563eb",
            background: "#dbeafe"
        },
        {
            title: "Shortlisted",
            value: getCount("Shortlisted"),
            icon: UserCheck,
            color: "#9333ea",
            background: "#f3e8ff"
        },
        {
            title: "Selected",
            value: getCount("Selected"),
            icon: CheckCircle,
            color: "#15803d",
            background: "#dcfce7"
        },
        {
            title: "Rejected",
            value: getCount("Rejected"),
            icon: XCircle,
            color: "#dc2626",
            background: "#fee2e2"
        }
    ];

    const getStudent = (studentId) =>
        students.find(student => student.studentId === studentId);

    const getJob = (jobId) =>
        jobs.find(job => job.jobId === jobId);

    const recentApplications = [...applications]
        .sort((a, b) =>
            new Date(b.appliedAt) - new Date(a.appliedAt)
        )
        .slice(0, 5);

    const recentStudents = [...students]
        .sort((a, b) =>
            new Date(b.createdAt) - new Date(a.createdAt)
        )
        .slice(0, 5);

    const registeredThisMonth = students.filter(student => {
        if (!student.createdAt) return false;

        const created = new Date(student.createdAt);
        const now = new Date();

        return (
            created.getMonth() === now.getMonth() &&
            created.getFullYear() === now.getFullYear()
        );
    }).length;

    return (
        <div style={{
            padding: "30px",
            minHeight: "100vh",
            background: "#f8fafc",
            fontFamily: "Arial, sans-serif"
        }}>

            <header style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "30px"
            }}>
                <div>
                    <h1 style={{ color: "#1e293b" }}>
                        Admin Dashboard
                    </h1>
                    <p style={{ color: "#64748b" }}>
                        Welcome, {admin.fullName}
                    </p>
                </div>

                <button
                    onClick={handleLogout}
                    style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "8px",
                        padding: "11px 18px",
                        background: "#fee2e2",
                        color: "#b91c1c",
                        border: "none",
                        borderRadius: "7px",
                        cursor: "pointer"
                    }}
                >
                    <LogOut size={17} />
                    Logout
                </button>
            </header>

            <h2>System Overview</h2>

            <div style={{
                display: "flex",
                gap: "12px",
                flexWrap: "wrap",
                marginBottom: "30px"
            }}>
                {[
                    ["Manage Jobs", "/admin/manage-jobs"],
                    ["Manage Students", "/admin/manage-students"],
                    ["Manage Applications", "/admin/manage-applications"]
                ].map(([label, path]) => (
                    <button
                        key={path}
                        onClick={() => navigate(path)}
                        style={{
                            padding: "12px 20px",
                            background: "#2563eb",
                            color: "white",
                            border: "none",
                            borderRadius: "8px",
                            cursor: "pointer"
                        }}
                    >
                        {label}
                    </button>
                ))}
            </div>

            {loading ? (
                <p>Loading dashboard analytics...</p>
            ) : (
                <>
                    <div style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
                        gap: "20px",
                        marginBottom: "35px"
                    }}>
                        {overviewCards.map((card, index) => {
                            const Icon = card.icon;

                            return (
                                <div key={index} style={{
                                    padding: "25px",
                                    borderRadius: "12px",
                                    background: "white",
                                    border: "1px solid #e2e8f0"
                                }}>
                                    <Icon size={30} color="#2563eb" />
                                    <h3>{card.title}</h3>
                                    <h1>{card.value}</h1>
                                </div>
                            );
                        })}
                    </div>

                    <h2>Application Analytics</h2>

                    <div style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))",
                        gap: "20px",
                        marginBottom: "35px"
                    }}>
                        {statusCards.map((card, index) => {
                            const Icon = card.icon;

                            return (
                                <div key={index} style={{
                                    padding: "22px",
                                    borderRadius: "12px",
                                    background: card.background
                                }}>
                                    <Icon size={28} color={card.color} />
                                    <h3 style={{ color: card.color }}>
                                        {card.title}
                                    </h3>
                                    <h1 style={{ color: card.color }}>
                                        {card.value}
                                    </h1>
                                </div>
                            );
                        })}
                    </div>

                    <h2>Registration Statistics</h2>

                    <div style={{
                        padding: "22px",
                        background: "white",
                        borderRadius: "12px",
                        border: "1px solid #e2e8f0",
                        marginBottom: "35px"
                    }}>
                        <TrendingUp size={28} color="#2563eb" />
                        <h3>New Students This Month</h3>
                        <h1>{registeredThisMonth}</h1>
                        <p style={{ color: "#64748b" }}>
                            Based on student registration dates
                        </p>
                    </div>

                    <h2>Recent Applications</h2>

                    <div style={{
                        background: "white",
                        padding: "20px",
                        borderRadius: "12px",
                        overflowX: "auto",
                        marginBottom: "35px"
                    }}>
                        <table style={{
                            width: "100%",
                            borderCollapse: "collapse",
                            textAlign: "left"
                        }}>
                            <thead>
                                <tr>
                                    <th style={{ padding: "12px" }}>Student</th>
                                    <th style={{ padding: "12px" }}>Job</th>
                                    <th style={{ padding: "12px" }}>Company</th>
                                    <th style={{ padding: "12px" }}>Status</th>
                                </tr>
                            </thead>

                            <tbody>
                                {recentApplications.map(app => {
                                    const student = getStudent(app.studentId);
                                    const job = getJob(app.jobId);

                                    return (
                                        <tr key={app.applicationId}>
                                            <td style={{ padding: "12px" }}>
                                                {student?.fullName || "Unknown"}
                                            </td>
                                            <td style={{ padding: "12px" }}>
                                                {job?.jobTitle || "Unknown"}
                                            </td>
                                            <td style={{ padding: "12px" }}>
                                                {job?.companyName || "N/A"}
                                            </td>
                                            <td style={{ padding: "12px" }}>
                                                {app.applicationStatus}
                                            </td>
                                        </tr>
                                    );
                                })}

                                {recentApplications.length === 0 && (
                                    <tr>
                                        <td colSpan="4" style={{ padding: "12px" }}>
                                            No applications available.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>

                    <h2>Recent Student Registrations</h2>

                    <div style={{
                        background: "white",
                        padding: "20px",
                        borderRadius: "12px",
                        overflowX: "auto"
                    }}>
                        <table style={{
                            width: "100%",
                            borderCollapse: "collapse",
                            textAlign: "left"
                        }}>
                            <thead>
                                <tr>
                                    <th style={{ padding: "12px" }}>Student Name</th>
                                    <th style={{ padding: "12px" }}>Email</th>
                                    <th style={{ padding: "12px" }}>Education</th>
                                    <th style={{ padding: "12px" }}>Registered Date</th>
                                </tr>
                            </thead>

                            <tbody>
                                {recentStudents.map(student => (
                                    <tr key={student.studentId}>
                                        <td style={{ padding: "12px" }}>
                                            {student.fullName}
                                        </td>
                                        <td style={{ padding: "12px" }}>
                                            {student.email}
                                        </td>
                                        <td style={{ padding: "12px" }}>
                                            {student.education || "N/A"}
                                        </td>
                                        <td style={{ padding: "12px" }}>
                                            {student.createdAt
                                                ? new Date(student.createdAt).toLocaleDateString()
                                                : "N/A"}
                                        </td>
                                    </tr>
                                ))}

                                {recentStudents.length === 0 && (
                                    <tr>
                                        <td colSpan="4" style={{ padding: "12px" }}>
                                            No students registered yet.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </>
            )}
        </div>
    );
}

export default AdminDashboard;
