
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import AssessmentPerformance from "../components/AssessmentPerformance";

import {
    LayoutDashboard,
    User,
    FileText,
    BriefcaseBusiness,
    Brain,
    BookOpen,
    ClipboardCheck,
    Settings,
    Bell,
    TrendingUp,
    Target,
    GraduationCap,
    LogOut
} from "lucide-react";

import {
    getStudentProfile,
    getJobRecommendations,
    getStudentApplications,
    getStudentSkills,
    applyForJob
} from "../services/dashboardService";

import "./StudentDashboard.css";

function StudentDashboard() {

    const navigate = useNavigate();

    const [student, setStudent] = useState(null);
    const [recommendations, setRecommendations] = useState([]);
    const [applications, setApplications] = useState([]);
    const [skills, setSkills] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [applyingJob, setApplyingJob] = useState(null);
    const [message, setMessage] = useState("");

    const handleLogout = () => {
        localStorage.removeItem("student");
        navigate("/login");
    };

    // Scroll to Job Recommendations section
    const handleJobRecommendations = () => {
        document.getElementById("job-recommendations")?.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    };

    useEffect(() => {

        const storedStudent = JSON.parse(
            localStorage.getItem("student") || "null"
        );

        if (!storedStudent?.studentId) {
            navigate("/login");
            return;
        }

        const studentId = storedStudent.studentId;

        const loadDashboard = async () => {
            try {

                const [profile, jobs, appliedJobs, studentSkills] =
                    await Promise.all([
                        getStudentProfile(studentId),
                        getJobRecommendations(studentId),
                        getStudentApplications(studentId),
                        getStudentSkills(studentId)
                    ]);

                setStudent(profile);
                setRecommendations(jobs.recommendations || []);
                setApplications(appliedJobs);
                setSkills(studentSkills || []);

            } catch (err) {
                console.error(err);
                setError("Unable to load dashboard data.");
            } finally {
                setLoading(false);
            }
        };

        loadDashboard();

    }, [navigate]);

    const handleApply = async (jobId) => {

        if (!student?.studentId) {
            navigate("/login");
            return;
        }

        const alreadyApplied = applications.some(
            application =>
                Number(application.jobId) === Number(jobId)
        );

        if (alreadyApplied) {
            setMessage("You have already applied for this job.");
            return;
        }

        try {

            setApplyingJob(jobId);
            setMessage("");

            await applyForJob(student.studentId, jobId);

            const updatedApplications =
                await getStudentApplications(student.studentId);

            setApplications(updatedApplications);

            setMessage("Application submitted successfully!");

        } catch (err) {

            console.error(err);

            setMessage(
                err.response?.data?.message ||
                "Unable to submit application. Please try again."
            );

        } finally {
            setApplyingJob(null);
        }
    };

    if (loading) {
        return <div className="loading-screen">Loading your dashboard...</div>;
    }

    if (error) {
        return <div className="error-screen">{error}</div>;
    }

    return (
        <div className="dashboard">

            <aside className="sidebar">

                <h2 className="logo">
                    Career<span>Guide</span>
                </h2>

                <p className="menu-title">MENU</p>

                <nav>

                    <a className="active">
                        <LayoutDashboard /> Dashboard
                    </a>

                    <a
    onClick={() =>
        document.getElementById("my-profile")?.scrollIntoView({
            behavior: "smooth",
            block: "start"
        })
    }
>
    <User /> My Profile
</a>

                    <a onClick={() => navigate("/resume-upload")}>
                        <FileText /> My Resume
                    </a>

                    <a onClick={handleJobRecommendations}>
                        <BriefcaseBusiness /> Job Recommendations
                    </a>

                    <a onClick={() => navigate("/skill-gap")}>
                        <Brain /> Skill Gap Analysis
                    </a>

                    <a onClick={() => navigate("/learning-roadmap")}>
                        <BookOpen /> Learning Roadmap
                    </a>

                    <a onClick={() => navigate("/skill-assessment")}>
                        <ClipboardCheck /> Skill Assessment
                    </a>

                    <a onClick={() => navigate("/my-applications")}>
                        <Target /> My Applications
                    </a>

                </nav>

                <div className="sidebar-bottom">

                    <a>
                        <Settings /> Settings
                    </a>

                    <a onClick={handleLogout}>
                        <LogOut /> Logout
                    </a>

                </div>

            </aside>

            <main className="main-content">

                <header className="topbar">

                    <div>
                        <h2>Student Dashboard</h2>
                        <p>Welcome back! Track your career progress.</p>
                    </div>

                    <div className="topbar-right">

                        <button className="icon-button">
                            <Bell />
                        </button>

                        <div className="avatar">
                            {student?.fullName?.charAt(0) || "S"}
                        </div>

                    </div>

                </header>

                <section className="welcome-card">

                    <div>

                        <p>YOUR CAREER JOURNEY STARTS HERE</p>

                        <h1>
                            Hello, {student?.fullName || "Student"}! 👋
                        </h1>

                        <h3>
                            Build your skills. Discover opportunities. Get hired.
                        </h3>

                        <button
                            className="primary-button"
                            onClick={() => navigate("/my-applications")}
                        >
                            View My Applications
                        </button>

                    </div>

                    <div className="welcome-icon">
                        <GraduationCap size={90} />
                    </div>

                </section>

                <AssessmentPerformance />

                <section className="stats-grid">

                    <div className="stat-card">
                        <div className="stat-icon purple">
                            <BriefcaseBusiness />
                        </div>
                        <p>Job Matches</p>
                        <h2>{recommendations.length}</h2>
                        <span>Available opportunities</span>
                    </div>

                    <div className="stat-card">
                        <div className="stat-icon blue">
                            <Brain />
                        </div>
                        <p>Skills Identified</p>
                        <h2>{skills.length}</h2>
                        <span>Extracted from your resume</span>
                    </div>

                    <div className="stat-card">
                        <div className="stat-icon green">
                            <Target />
                        </div>
                        <p>Applications</p>
                        <h2>{applications.length}</h2>
                        <span>Jobs applied</span>
                    </div>

                    <div className="stat-card">
                        <div className="stat-icon orange">
                            <TrendingUp />
                        </div>
                        <p>Profile Progress</p>
                        <h2>80%</h2>
                        <span>Keep improving your profile</span>
                    </div>

                </section>

                <section className="content-grid">

                    {/* Job Recommendations */}
                    <div
                        className="content-card"
                        id="job-recommendations"
                    >

                        <h2>Top Job Recommendations</h2>

                        <p className="card-subtitle">
                            Opportunities matching your skills
                        </p>

                        {message && (
                            <p className="application-message">
                                {message}
                            </p>
                        )}

                        {recommendations.slice(0, 3).map(job => {

                            const alreadyApplied = applications.some(
                                application =>
                                    Number(application.jobId) === Number(job.job_id)
                            );

                            return (

                                <div className="job-item" key={job.job_id}>

                                    <div>
                                        <h3>{job.job_title}</h3>
                                        <p>{job.company_name}</p>

                                        <button
                                            className="apply-button"
                                            disabled={
                                                alreadyApplied ||
                                                applyingJob === job.job_id
                                            }
                                            onClick={() => handleApply(job.job_id)}
                                        >
                                            {applyingJob === job.job_id
                                                ? "Applying..."
                                                : alreadyApplied
                                                    ? "Applied"
                                                    : "Apply Now"}
                                        </button>
                                    </div>

                                    <strong>
                                        {Number(job.match_percentage).toFixed(0)}%
                                    </strong>

                                </div>

                            );

                        })}

                        {recommendations.length === 0 && (
                            <p>No job recommendations available.</p>
                        )}

                    </div>

                    {/* My Skills */}
                    <div className="content-card">

                        <h2>My Skills</h2>

                        <p className="card-subtitle">
                            Skills detected from your resume
                        </p>

                        <div className="skills-list">

                            {skills.map(skill => (
                                <span key={skill.skillId}>
                                    {skill.skillName}
                                </span>
                            ))}

                        </div>

                        {skills.length === 0 && (
                            <p>
                                No skills found. Upload your resume to identify skills.
                            </p>
                        )}

                        <button
                            className="secondary-button"
                            onClick={() => navigate("/skill-gap")}
                        >
                            View Skill Analysis
                        </button>

                    </div>

                               </section>

                {/* My Profile */}
                <section
                    className="content-card"
                    id="my-profile"
                    style={{ marginTop: "25px" }}
                >
                    <h2>My Profile</h2>

                    <p className="card-subtitle">
                        Your personal and academic information
                    </p>

                    <div className="profile-details">

                        <div>
                            <strong>Full Name</strong>
                            <p>{student?.fullName || "Not available"}</p>
                        </div>

                        <div>
                            <strong>Email</strong>
                            <p>{student?.email || "Not available"}</p>
                        </div>

                        <div>
                            <strong>Education</strong>
                            <p>{student?.education || "Not available"}</p>
                        </div>

                        <div>
                            <strong>Graduation Year</strong>
                            <p>{student?.graduationYear || "Not available"}</p>
                        </div>

                        <div>
                            <strong>Student ID</strong>
                            <p>{student?.studentId || "Not available"}</p>
                        </div>

                    </div>
                </section>

            </main>

        </div>
    );
}

export default StudentDashboard;
