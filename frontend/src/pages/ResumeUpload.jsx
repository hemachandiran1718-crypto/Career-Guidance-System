
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

import {
    Upload,
    FileText,
    CheckCircle,
    AlertCircle,
    ArrowLeft,
    Calendar,
    Award
} from "lucide-react";

import {
    getStudentResumes,
    getStudentSkills
} from "../services/dashboardService";

import "./ResumeUpload.css";

function ResumeUpload() {

    const navigate = useNavigate();

    const [file, setFile] = useState(null);
    const [loading, setLoading] = useState(false);
    const [dataLoading, setDataLoading] = useState(true);

    const [resumes, setResumes] = useState([]);
    const [skills, setSkills] = useState([]);

    const [result, setResult] = useState(null);
    const [error, setError] = useState("");

    const student = JSON.parse(
        localStorage.getItem("student") || "null"
    );

    const studentId = student?.studentId;

    const loadExistingData = async () => {

        if (!studentId) {
            navigate("/login");
            return;
        }

        try {

            setDataLoading(true);

            const [resumeData, skillData] = await Promise.all([
                getStudentResumes(studentId),
                getStudentSkills(studentId)
            ]);

            const sortedResumes = [...resumeData].sort(
                (a, b) =>
                    new Date(b.uploadedAt) - new Date(a.uploadedAt)
            );

            setResumes(sortedResumes);
            setSkills(skillData);

        } catch (err) {

            console.error("Failed to load resume information:", err);

            setError(
                "Unable to load your existing resume information."
            );

        } finally {

            setDataLoading(false);

        }
    };

    useEffect(() => {
        loadExistingData();
    }, [studentId]);

    const handleFileChange = (e) => {

        const selectedFile = e.target.files[0];

        setResult(null);
        setError("");

        if (!selectedFile) {
            setFile(null);
            return;
        }

        if (selectedFile.type !== "application/pdf") {
            setFile(null);
            setError("Please select a PDF file only.");
            return;
        }

        setFile(selectedFile);
    };

    const handleUpload = async (e) => {

        e.preventDefault();

        if (!file) {
            setError("Please select your resume first.");
            return;
        }

        if (!studentId) {
            navigate("/login");
            return;
        }

        const formData = new FormData();
        formData.append("resume", file);

        try {

            setLoading(true);
            setError("");
            setResult(null);

            const response = await axios.post(
                `http://127.0.0.1:5000/upload-resume/${studentId}`,
                formData
            );

            setResult(response.data);
            setFile(null);

            await loadExistingData();

        } catch (err) {

            setError(
                err.response?.data?.error ||
                "Resume upload failed. Please try again."
            );

        } finally {

            setLoading(false);

        }
    };

    return (

        <div className="resume-page">

            <div className="resume-header">

                <button
                    className="resume-back-button"
                    onClick={() => navigate("/")}
                >
                    <ArrowLeft size={18} />
                    Dashboard
                </button>

                <h1>My Resume</h1>

                <p>
                    Manage your resume and view your extracted skills.
                </p>

            </div>

            <div className="resume-upload-card">

                <div className="resume-icon">
                    <Upload size={38} />
                </div>

                <h2>Upload PDF Resume</h2>

                <p className="resume-description">
                    Select your latest resume in PDF format.
                </p>

                <form onSubmit={handleUpload}>

                    <label className="resume-file-area">

                        <FileText size={35} />

                        <strong>
                            {file ? file.name : "Choose your resume"}
                        </strong>

                        <span>
                            Click here to browse PDF files
                        </span>

                        <input
                            type="file"
                            accept=".pdf,application/pdf"
                            onChange={handleFileChange}
                        />

                    </label>

                    {error && (
                        <div className="resume-error">
                            <AlertCircle size={18} />
                            {error}
                        </div>
                    )}

                    {result && (
                        <div className="resume-success">

                            <CheckCircle size={22} />

                            <div>
                                <h3>{result.message}</h3>

                                <p>
                                    {result.total_skills} skills identified
                                    successfully!
                                </p>
                            </div>

                        </div>
                    )}

                    {result?.extracted_skills?.length > 0 && (
                        <div className="extracted-skills">

                            <h3>AI Identified Skills</h3>

                            <div className="extracted-skills-list">

                                {result.extracted_skills.map(
                                    (skill, index) => (
                                        <span key={index}>
                                            {skill}
                                        </span>
                                    )
                                )}

                            </div>

                        </div>
                    )}

                    <button
                        type="submit"
                        className="resume-upload-button"
                        disabled={loading || !file}
                    >
                        {loading
                            ? "Analyzing Resume..."
                            : "Upload & Analyze"}
                    </button>

                </form>

                <p className="resume-note">
                    Supported format: PDF
                </p>

            </div>

            {/* Existing Uploaded Resumes */}

            <div
                className="resume-upload-card"
                style={{ marginTop: "25px" }}
            >

                <h2>My Uploaded Resumes</h2>

                <p className="resume-description">
                    Your previously uploaded resume files.
                </p>

                {dataLoading ? (

                    <p>Loading your resumes...</p>

                ) : resumes.length > 0 ? (

                    <div className="resume-history">

                        {resumes.map((resume, index) => (

                            <div
                                key={resume.resumeId}
                                className="resume-history-item"
                            >

                                <FileText size={28} />

                                <div>
                                    <strong>
                                        {resume.fileName}
                                    </strong>

                                    <p>
                                        <Calendar size={14} />
                                        {" "}
                                        {new Date(
                                            resume.uploadedAt
                                        ).toLocaleString()}
                                    </p>

                                    {index === 0 && (
                                        <span className="latest-resume">
                                            Latest Resume
                                        </span>
                                    )}

                                </div>

                            </div>

                        ))}

                    </div>

                ) : (

                    <p>No resume uploaded yet.</p>

                )}

            </div>

            {/* Extracted Skills */}

            <div
                className="resume-upload-card"
                style={{ marginTop: "25px" }}
            >

                <h2>
                    <Award size={23} />
                    {" "}My Extracted Skills
                </h2>

                <p className="resume-description">
                    Skills identified from your uploaded resume.
                </p>

                {dataLoading ? (

                    <p>Loading your skills...</p>

                ) : skills.length > 0 ? (

                    <div className="extracted-skills-list">

                        {skills.map(skill => (

                            <span key={skill.skillId}>
                                {skill.skillName}
                                {" - "}
                                {skill.proficiencyLevel}
                            </span>

                        ))}

                    </div>

                ) : (

                    <p>
                        No skills found. Upload your resume to identify skills.
                    </p>

                )}

            </div>

            <button
                className="resume-dashboard-button"
                onClick={() => navigate("/")}
                style={{ marginTop: "25px" }}
            >
                Return to Dashboard
            </button>

        </div>

    );
}

export default ResumeUpload;
