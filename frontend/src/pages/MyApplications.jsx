
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { BriefcaseBusiness, CalendarDays, MapPin, ArrowLeft } from "lucide-react";
import { getStudentApplications, getAllJobs } from "../services/dashboardService";
import "./MyApplications.css";

function MyApplications() {
    const navigate = useNavigate();

    const [applications, setApplications] = useState([]);
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const loadApplications = async () => {
            try {
                const student = JSON.parse(localStorage.getItem("student"));

                if (!student?.studentId) {
                    navigate("/login");
                    return;
                }

                const [applicationData, jobData] = await Promise.all([
                    getStudentApplications(student.studentId),
                    getAllJobs()
                ]);

                setApplications(applicationData);
                setJobs(jobData);
            } catch (err) {
                setError("Unable to load your applications. Please try again.");
            } finally {
                setLoading(false);
            }
        };

        loadApplications();
    }, [navigate]);

    const getJob = (jobId) => {
        return jobs.find((job) => job.jobId === jobId);
    };

    if (loading) {
        return <div className="applications-page">Loading applications...</div>;
    }

    return (
        <div className="applications-page">
            <div className="applications-header">
                <button className="back-button" onClick={() => navigate("/")}>
                    <ArrowLeft size={18} />
                    Dashboard
                </button>

                <h1>My Applications</h1>
                <p>Track all your submitted job applications.</p>
            </div>

            {error && <p className="applications-error">{error}</p>}

            <div className="applications-summary">
                <BriefcaseBusiness size={24} />
                <div>
                    <h2>{applications.length}</h2>
                    <p>Total Applications</p>
                </div>
            </div>

            {applications.length === 0 ? (
                <div className="empty-applications">
                    <BriefcaseBusiness size={45} />
                    <h2>No Applications Yet</h2>
                    <p>Explore job recommendations and apply for your first job.</p>
                    <button onClick={() => navigate("/")}>Explore Jobs</button>
                </div>
            ) : (
                <div className="applications-list">
                    {applications.map((application) => {
                        const job = getJob(application.jobId);

                        return (
                            <div className="application-card" key={application.applicationId}>
                                <div className="application-card-header">
                                    <div>
                                        <h2>{job?.jobTitle || `Job #${application.jobId}`}</h2>
                                        <p className="company-name">
                                            {job?.companyName || "Company details unavailable"}
                                        </p>
                                    </div>

                                    <span className={`status-badge ${application.applicationStatus?.toLowerCase()}`}>
                                        {application.applicationStatus}
                                    </span>
                                </div>

                                <div className="application-details">
                                    {job?.location && (
                                        <span><MapPin size={16} /> {job.location}</span>
                                    )}

                                    <span>
                                        <CalendarDays size={16} />
                                        {application.appliedAt
                                            ? new Date(application.appliedAt).toLocaleDateString()
                                            : "Date unavailable"}
                                    </span>
                                </div>

                                {job?.jobType && <p className="job-type">{job.jobType}</p>}
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
}

export default MyApplications;
