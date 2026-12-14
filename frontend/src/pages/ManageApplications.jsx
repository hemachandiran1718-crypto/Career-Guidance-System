
import { useEffect, useState } from "react";
import { Search, BriefcaseBusiness, ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import {
    getAllApplications,
    updateApplicationStatus,
    getAllJobs
} from "../services/dashboardService";
import axios from "axios";
import "./ManageApplications.css";

const API = import.meta.env.VITE_API_BASE_URL || "http://localhost:8080";

function ManageApplications() {
    const navigate = useNavigate();

    const [applications, setApplications] = useState([]);
    const [students, setStudents] = useState([]);
    const [jobs, setJobs] = useState([]);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState("");

    const loadData = async () => {
        try {
            const [appData, studentData, jobData] = await Promise.all([
                getAllApplications(),
                axios.get(`${API}/api/students`),
                getAllJobs()
            ]);

            setApplications(appData);
            setStudents(studentData.data);
            setJobs(jobData);
        } catch (error) {
            setMessage("Unable to load application details.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadData();
    }, []);

    const handleStatusChange = async (applicationId, status) => {
        try {
            await updateApplicationStatus(applicationId, status);
            setMessage("Application status updated successfully!");
            await loadData();
        } catch (error) {
            setMessage("Unable to update application status.");
        }
    };

    const getStudent = (studentId) =>
        students.find(student => student.studentId === studentId);

    const getJob = (jobId) =>
        jobs.find(job => job.jobId === jobId);

    const filteredApplications = applications.filter(application => {
        const student = getStudent(application.studentId);
        const job = getJob(application.jobId);

        const searchText = search.toLowerCase();

        return (
            student?.fullName?.toLowerCase().includes(searchText) ||
            student?.email?.toLowerCase().includes(searchText) ||
            job?.jobTitle?.toLowerCase().includes(searchText) ||
            job?.companyName?.toLowerCase().includes(searchText)
        );
    });

    return (
        <div className="manage-applications-page">

            <button
                className="back-button"
                onClick={() => navigate(-1)}
            >
                <ArrowLeft size={18} />
                Back to Admin Dashboard
            </button>

            <div className="manage-applications-header">
                <div>
                    <h1>Manage Applications</h1>
                    <p>View and manage student job applications</p>
                </div>

                <div className="application-count">
                    <BriefcaseBusiness size={22} />
                    Total Applications: {applications.length}
                </div>
            </div>

            {message && (
                <p className="application-message">{message}</p>
            )}

            <div className="application-search">
                <Search size={20} />
                <input
                    type="text"
                    placeholder="Search student, email, job or company..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
            </div>

            <div className="applications-table-container">
                <h2>
                    Student Applications ({filteredApplications.length})
                </h2>

                {loading ? (
                    <p>Loading applications...</p>
                ) : (
                    <table className="applications-table">
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Student</th>
                                <th>Email</th>
                                <th>Job Title</th>
                                <th>Company</th>
                                <th>Applied Date</th>
                                <th>Status</th>
                            </tr>
                        </thead>

                        <tbody>
                            {filteredApplications.map(application => {
                                const student = getStudent(application.studentId);
                                const job = getJob(application.jobId);

                                return (
                                    <tr key={application.applicationId}>
                                        <td>{application.applicationId}</td>
                                        <td>{student?.fullName || "Unknown"}</td>
                                        <td>{student?.email || "N/A"}</td>
                                        <td>{job?.jobTitle || "Unknown"}</td>
                                        <td>{job?.companyName || "N/A"}</td>
                                        <td>
                                            {application.appliedAt
                                                ? new Date(application.appliedAt).toLocaleDateString()
                                                : "N/A"}
                                        </td>
                                        <td>
                                            <select
                                                value={application.applicationStatus}
                                                onChange={(e) =>
                                                    handleStatusChange(
                                                        application.applicationId,
                                                        e.target.value
                                                    )
                                                }
                                            >
                                                <option value="Applied">Applied</option>
                                                <option value="Shortlisted">Shortlisted</option>
                                                <option value="Rejected">Rejected</option>
                                                <option value="Selected">Selected</option>
                                            </select>
                                        </td>
                                    </tr>
                                );
                            })}

                            {filteredApplications.length === 0 && (
                                <tr>
                                    <td colSpan="7">No applications found.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                )}
            </div>
        </div>
    );
}

export default ManageApplications;
