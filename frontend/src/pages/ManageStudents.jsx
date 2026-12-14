
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

import {
    Search,
    Eye,
    Trash2,
    X,
    Users,
    Pencil,
    FileText,
    UserRound,
    Code,
    Award,
    BriefcaseBusiness,
    GraduationCap,
    CheckCircle,
    Clock,
    Target,
    ArrowLeft
} from "lucide-react";

import {
    getStudentResumes,
    getAdminStudentSkills,
    getStudentApplications,
    getAllJobs,
    getAdminStudentLearningProgress
} from "../services/dashboardService";

import "./ManageStudents.css";

const API = `${import.meta.env.VITE_API_BASE_URL || "http://localhost:8080"}/api/students`;

function ManageStudents() {
    const navigate = useNavigate();

    const [students, setStudents] = useState([]);
    const [search, setSearch] = useState("");
    const [selectedStudent, setSelectedStudent] = useState(null);

    const [studentResumes, setStudentResumes] = useState([]);
    const [studentSkills, setStudentSkills] = useState([]);
    const [studentApplications, setStudentApplications] = useState([]);
    const [learningProgress, setLearningProgress] = useState([]);

    const [resumeLoading, setResumeLoading] = useState(false);
    const [editingStudent, setEditingStudent] = useState(null);
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(true);

    const [editForm, setEditForm] = useState({
        fullName: "",
        email: "",
        education: "",
        graduationYear: ""
    });

    const loadStudents = async () => {
        try {
            const response = await axios.get(API);
            setStudents(response.data);
        } catch (error) {
            setMessage("Unable to load students.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadStudents();
    }, []);

    // View complete student profile
    const handleView = async (studentId) => {
        try {
            setResumeLoading(true);
            setSelectedStudent(null);

            setStudentResumes([]);
            setStudentSkills([]);
            setStudentApplications([]);
            setLearningProgress([]);

            const [
                studentResponse,
                resumes,
                skills,
                applications,
                jobs,
                progress
            ] = await Promise.all([
                axios.get(`${API}/${studentId}`),
                getStudentResumes(studentId),
                getAdminStudentSkills(studentId),
                getStudentApplications(studentId),
                getAllJobs(),
                getAdminStudentLearningProgress(studentId)
            ]);

            const applicationHistory = applications.map(application => {
                const job = jobs.find(
                    job => Number(job.jobId) === Number(application.jobId)
                );

                return {
                    ...application,
                    jobTitle: job?.jobTitle || "Job details unavailable",
                    companyName: job?.companyName || "N/A",
                    location: job?.location || "N/A",
                    jobType: job?.jobType || "N/A"
                };
            });

            setSelectedStudent(studentResponse.data);
            setStudentResumes(resumes);
            setStudentSkills(skills);
            setStudentApplications(applicationHistory);
            setLearningProgress(progress);

        } catch (error) {
            console.error("Student profile error:", error);
            setMessage("Unable to load student profile.");
        } finally {
            setResumeLoading(false);
        }
    };

    // Learning progress calculations
    const completedTopics = learningProgress.filter(
        item => item.isCompleted === true
    ).length;

    const totalTopics = learningProgress.length;

    const pendingTopics = totalTopics - completedTopics;

    const completionPercentage = totalTopics > 0
        ? Math.round((completedTopics / totalTopics) * 100)
        : 0;

    // Group learning progress by job and skill
    const groupedProgress = learningProgress.reduce((groups, item) => {
        const key = `${item.jobId}-${item.skillName}`;

        if (!groups[key]) {
            groups[key] = {
                jobId: item.jobId,
                skillName: item.skillName,
                topics: []
            };
        }

        groups[key].topics.push(item);

        return groups;
    }, {});

    // Edit student
    const handleEdit = (student) => {
        setEditingStudent(student);

        setEditForm({
            fullName: student.fullName || "",
            email: student.email || "",
            education: student.education || "",
            graduationYear: student.graduationYear || ""
        });
    };

    // Update student
    const handleUpdate = async (e) => {
        e.preventDefault();

        try {
            await axios.put(`${API}/${editingStudent.studentId}`, {
                ...editForm,
                graduationYear: Number(editForm.graduationYear)
            });

            setMessage("Student updated successfully!");
            setEditingStudent(null);

            await loadStudents();

        } catch (error) {
            setMessage(
                error.response?.data?.message ||
                "Unable to update student."
            );
        }
    };

    // Delete student
    const handleDelete = async (studentId) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this student?"
        );

        if (!confirmDelete) return;

        try {
            await axios.delete(`${API}/${studentId}`);

            setMessage("Student deleted successfully!");
            setSelectedStudent(null);

            await loadStudents();

        } catch (error) {
            setMessage(
                error.response?.data?.message ||
                "Unable to delete student."
            );
        }
    };

    const filteredStudents = students.filter(student =>
        student.fullName?.toLowerCase().includes(search.toLowerCase()) ||
        student.email?.toLowerCase().includes(search.toLowerCase())
    );

    // Application status styling
    const getStatusStyle = (status) => {
        const normalizedStatus = status?.toLowerCase();

        const styles = {
            applied: {
                background: "#dbeafe",
                color: "#1d4ed8"
            },
            shortlisted: {
                background: "#fef3c7",
                color: "#b45309"
            },
            selected: {
                background: "#dcfce7",
                color: "#166534"
            },
            rejected: {
                background: "#fee2e2",
                color: "#b91c1c"
            }
        };

        return styles[normalizedStatus] || {
            background: "#f1f5f9",
            color: "#475569"
        };
    };

    return (
        <div className="manage-students-page">

            {/* Header */}
            <div className="manage-students-header">
                <div>
                    <button
                        type="button"
                        onClick={() => navigate(-1)}
                        style={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: "8px",
                            marginBottom: "16px",
                            padding: "9px 14px",
                            border: "1px solid #d1d5db",
                            borderRadius: "8px",
                            background: "#ffffff",
                            color: "#374151",
                            cursor: "pointer"
                        }}
                    >
                        <ArrowLeft size={18} />
                        Back to Admin Dashboard
                    </button>

                    <h1>Manage Students</h1>
                    <p>View and manage registered students</p>
                </div>

                <div className="student-count">
                    <Users size={22} />
                    Total Students: {students.length}
                </div>
            </div>

            {message && (
                <p className="student-message">{message}</p>
            )}

            {/* Search */}
            <div className="student-search">
                <Search size={20} />

                <input
                    type="text"
                    placeholder="Search by student name or email..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
            </div>

            {/* Students Table */}
            <div className="students-table-container">
                <h2>Registered Students ({filteredStudents.length})</h2>

                {loading ? (
                    <p>Loading students...</p>
                ) : (
                    <table className="students-table">
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Student Name</th>
                                <th>Email</th>
                                <th>Education</th>
                                <th>Graduation Year</th>
                                <th>Actions</th>
                            </tr>
                        </thead>

                        <tbody>
                            {filteredStudents.map(student => (
                                <tr key={student.studentId}>
                                    <td>{student.studentId}</td>
                                    <td>{student.fullName}</td>
                                    <td>{student.email}</td>
                                    <td>{student.education || "N/A"}</td>
                                    <td>{student.graduationYear || "N/A"}</td>

                                    <td>
                                        <button
                                            className="student-view-btn"
                                            title="View Student Profile"
                                            onClick={() => handleView(student.studentId)}
                                        >
                                            <Eye size={17} />
                                        </button>

                                        <button
                                            className="student-edit-btn"
                                            title="Edit Student"
                                            onClick={() => handleEdit(student)}
                                        >
                                            <Pencil size={17} />
                                        </button>

                                        <button
                                            className="student-delete-btn"
                                            title="Delete Student"
                                            onClick={() => handleDelete(student.studentId)}
                                        >
                                            <Trash2 size={17} />
                                        </button>
                                    </td>
                                </tr>
                            ))}

                            {filteredStudents.length === 0 && (
                                <tr>
                                    <td colSpan="6">No students found.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                )}
            </div>

            {/* Complete Student Profile Modal */}
            {selectedStudent && (
                <div className="student-modal-overlay">
                    <div className="student-modal">

                        <div className="student-modal-header">
                            <h2>Complete Student Profile</h2>

                            <button onClick={() => setSelectedStudent(null)}>
                                <X size={22} />
                            </button>
                        </div>

                        <div className="student-details">

                            <h3>
                                <UserRound size={18} />
                                Personal Information
                            </h3>

                            <p>
                                <strong>Student ID:</strong>{" "}
                                {selectedStudent.studentId}
                            </p>

                            <p>
                                <strong>Full Name:</strong>{" "}
                                {selectedStudent.fullName}
                            </p>

                            <p>
                                <strong>Email:</strong>{" "}
                                {selectedStudent.email}
                            </p>

                            <p>
                                <strong>Education:</strong>{" "}
                                {selectedStudent.education || "N/A"}
                            </p>

                            <p>
                                <strong>Graduation Year:</strong>{" "}
                                {selectedStudent.graduationYear || "N/A"}
                            </p>

                            <p>
                                <strong>Registered At:</strong>{" "}
                                {selectedStudent.createdAt
                                    ? new Date(selectedStudent.createdAt).toLocaleDateString()
                                    : "N/A"}
                            </p>

                            <hr />

                            <h3>
                                <FileText size={18} />
                                Uploaded Resumes
                            </h3>

                            {resumeLoading ? (
                                <p>Loading resumes...</p>
                            ) : studentResumes.length > 0 ? (
                                studentResumes.map(resume => (
                                    <div
                                        key={resume.resumeId}
                                        className="student-resume-item"
                                    >
                                        <p>
                                            <strong>File Name:</strong>{" "}
                                            {resume.fileName}
                                        </p>

                                        <p>
                                            <strong>Uploaded At:</strong>{" "}
                                            {resume.uploadedAt
                                                ? new Date(resume.uploadedAt).toLocaleString()
                                                : "N/A"}
                                        </p>
                                    </div>
                                ))
                            ) : (
                                <p>No resume uploaded yet.</p>
                            )}

                            <hr />

                            <h3>
                                <Code size={18} />
                                Technical Skills ({studentSkills.length})
                            </h3>

                            {resumeLoading ? (
                                <p>Loading skills...</p>
                            ) : studentSkills.length > 0 ? (
                                <div className="student-skills-list">
                                    {studentSkills.map(skill => (
                                        <div
                                            key={skill.skillId}
                                            className="student-skill-item"
                                        >
                                            <div className="student-skill-name">
                                                <Award size={16} />
                                                <strong>{skill.skillName}</strong>
                                            </div>

                                            <p>
                                                Category: {skill.category || "N/A"}
                                            </p>

                                            <p>
                                                Proficiency:{" "}
                                                {skill.proficiencyLevel || "Not Assessed"}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <p>No skills found for this student.</p>
                            )}

                            <hr />

                            <h3>
                                <BriefcaseBusiness size={18} />
                                Application History ({studentApplications.length})
                            </h3>

                            {resumeLoading ? (
                                <p>Loading application history...</p>
                            ) : studentApplications.length > 0 ? (
                                <div className="student-applications-list">
                                    {studentApplications.map(application => (
                                        <div
                                            key={application.applicationId}
                                            className="student-application-item"
                                        >
                                            <h4>{application.jobTitle}</h4>

                                            <p>
                                                <strong>Company:</strong>{" "}
                                                {application.companyName}
                                            </p>

                                            <p>
                                                <strong>Location:</strong>{" "}
                                                {application.location}
                                            </p>

                                            <p>
                                                <strong>Job Type:</strong>{" "}
                                                {application.jobType}
                                            </p>

                                            <p>
                                                <strong>Applied At:</strong>{" "}
                                                {application.appliedAt
                                                    ? new Date(application.appliedAt).toLocaleDateString()
                                                    : "N/A"}
                                            </p>

                                            <p>
                                                <strong>Status:</strong>{" "}
                                                <span
                                                    style={{
                                                        ...getStatusStyle(application.applicationStatus),
                                                        display: "inline-block",
                                                        padding: "5px 12px",
                                                        borderRadius: "20px",
                                                        fontSize: "13px",
                                                        fontWeight: "bold"
                                                    }}
                                                >
                                                    {application.applicationStatus || "N/A"}
                                                </span>
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <p>This student has not applied for any jobs yet.</p>
                            )}

                            <hr />

                            <h3>
                                <GraduationCap size={20} />
                                Student Learning Progress
                            </h3>

                            {resumeLoading ? (
                                <p>Loading learning progress...</p>
                            ) : totalTopics > 0 ? (
                                <>
                                    <div className="learning-progress-summary">

                                        <div className="learning-progress-card">
                                            <Target size={22} />
                                            <h2>{totalTopics}</h2>
                                            <p>Total Topics</p>
                                        </div>

                                        <div className="learning-progress-card">
                                            <CheckCircle size={22} />
                                            <h2>{completedTopics}</h2>
                                            <p>Completed</p>
                                        </div>

                                        <div className="learning-progress-card">
                                            <Clock size={22} />
                                            <h2>{pendingTopics}</h2>
                                            <p>Pending</p>
                                        </div>

                                    </div>

                                    <div className="learning-progress-overview">
                                        <div className="learning-progress-heading">
                                            <strong>Overall Completion</strong>
                                            <strong>{completionPercentage}%</strong>
                                        </div>

                                        <div className="learning-progress-bar">
                                            <div
                                                className="learning-progress-fill"
                                                style={{
                                                    width: `${completionPercentage}%`
                                                }}
                                            />
                                        </div>
                                    </div>

                                    <h4>Job and Skill-wise Progress</h4>

                                    {Object.values(groupedProgress).map(group => {
                                        const completed = group.topics.filter(
                                            topic => topic.isCompleted === true
                                        ).length;

                                        const total = group.topics.length;

                                        const percentage = Math.round(
                                            (completed / total) * 100
                                        );

                                        return (
                                            <div
                                                key={`${group.jobId}-${group.skillName}`}
                                                className="learning-progress-item"
                                            >
                                                <h4>{group.skillName}</h4>

                                                <p>Job ID: {group.jobId}</p>

                                                <p>
                                                    Completed: {completed} / {total}
                                                </p>

                                                <div className="learning-progress-bar">
                                                    <div
                                                        className="learning-progress-fill"
                                                        style={{
                                                            width: `${percentage}%`
                                                        }}
                                                    />
                                                </div>

                                                <p>{percentage}% completed</p>

                                                <div className="learning-topic-list">
                                                    {group.topics.map(topic => (
                                                        <p key={topic.progressId}>
                                                            {topic.isCompleted ? "✓" : "○"}{" "}
                                                            {topic.topicName}
                                                        </p>
                                                    ))}
                                                </div>
                                            </div>
                                        );
                                    })}
                                </>
                            ) : (
                                <p>
                                    No learning progress recorded for this student yet.
                                </p>
                            )}

                        </div>

                        <button
                            className="student-modal-close"
                            onClick={() => setSelectedStudent(null)}
                        >
                            Close
                        </button>

                    </div>
                </div>
            )}

            {/* Edit Student Modal */}
            {editingStudent && (
                <div className="student-modal-overlay">
                    <div className="student-modal">

                        <div className="student-modal-header">
                            <h2>Edit Student</h2>

                            <button onClick={() => setEditingStudent(null)}>
                                <X size={22} />
                            </button>
                        </div>

                        <form onSubmit={handleUpdate}>
                            <div className="student-edit-form">

                                <label>Full Name</label>

                                <input
                                    type="text"
                                    required
                                    value={editForm.fullName}
                                    onChange={(e) => setEditForm({
                                        ...editForm,
                                        fullName: e.target.value
                                    })}
                                />

                                <label>Email</label>

                                <input
                                    type="email"
                                    required
                                    value={editForm.email}
                                    onChange={(e) => setEditForm({
                                        ...editForm,
                                        email: e.target.value
                                    })}
                                />

                                <label>Education</label>

                                <input
                                    type="text"
                                    value={editForm.education}
                                    onChange={(e) => setEditForm({
                                        ...editForm,
                                        education: e.target.value
                                    })}
                                />

                                <label>Graduation Year</label>

                                <input
                                    type="number"
                                    required
                                    min="2000"
                                    max="2100"
                                    value={editForm.graduationYear}
                                    onChange={(e) => setEditForm({
                                        ...editForm,
                                        graduationYear: e.target.value
                                    })}
                                />

                            </div>

                            <button
                                type="submit"
                                className="student-modal-close"
                            >
                                Update Student
                            </button>
                        </form>

                    </div>
                </div>
            )}

        </div>
    );
}

export default ManageStudents;
