
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
    Target,
    CheckCircle,
    AlertCircle,
    BriefcaseBusiness,
    ArrowLeft
} from "lucide-react";

import {
    getJobRecommendations,
    getStudentSkills,
    getJobRequiredSkills
} from "../services/dashboardService";

import "./SkillGapAnalysis.css";

function SkillGapAnalysis() {

    const navigate = useNavigate();

    const [jobs, setJobs] = useState([]);
    const [skills, setSkills] = useState([]);
    const [requiredSkills, setRequiredSkills] = useState([]);
    const [selectedJob, setSelectedJob] = useState("");
    const [loading, setLoading] = useState(true);
    const [gapLoading, setGapLoading] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {

        const storedStudent = JSON.parse(
            localStorage.getItem("student") || "null"
        );

        if (!storedStudent?.studentId) {
            navigate("/login");
            return;
        }

        const studentId = storedStudent.studentId;

        const loadData = async () => {
            try {

                const [jobData, skillData] = await Promise.all([
                    getJobRecommendations(studentId),
                    getStudentSkills(studentId)
                ]);

                const jobList = jobData.recommendations || [];

                setJobs(jobList);
                setSkills(skillData || []);

                if (jobList.length > 0) {
                    setSelectedJob(String(jobList[0].job_id));
                }

            } catch (err) {
                console.error(err);
                setError("Unable to load skill gap data.");
            } finally {
                setLoading(false);
            }
        };

        loadData();

    }, [navigate]);

    useEffect(() => {

        if (!selectedJob) {
            setRequiredSkills([]);
            return;
        }

        const loadRequiredSkills = async () => {
            try {
                setGapLoading(true);
                setError("");

                const result = await getJobRequiredSkills(selectedJob);
                setRequiredSkills(result || []);

            } catch (err) {
                console.error(err);
                setError("Unable to load required skills.");
                setRequiredSkills([]);
            } finally {
                setGapLoading(false);
            }
        };

        loadRequiredSkills();

    }, [selectedJob]);

    if (loading) {
        return (
            <div className="loading-screen">
                Loading skill analysis...
            </div>
        );
    }

    if (error && jobs.length === 0) {
        return <div className="error-screen">{error}</div>;
    }

    const studentSkillNames = skills.map(skill =>
        skill.skillName.toLowerCase()
    );

    const matchingSkills = requiredSkills.filter(skill =>
        studentSkillNames.includes(skill.skillName.toLowerCase())
    );

    const missingSkills = requiredSkills.filter(skill =>
        !studentSkillNames.includes(skill.skillName.toLowerCase())
    );

    const totalRequired = requiredSkills.length;

    const matchPercentage = totalRequired > 0
        ? Math.round((matchingSkills.length / totalRequired) * 100)
        : 0;

    return (
        <div className="skill-gap-page">

            <button
                className="resume-back-button"
                onClick={() => navigate("/")}
            >
                <ArrowLeft size={18} />
                Dashboard
            </button>

            <header className="skill-gap-header">
                <div>
                    <h1>Skill Gap Analysis</h1>
                    <p>
                        Identify your strengths and discover skills to improve.
                    </p>
                </div>

                <div className="skill-gap-header-icon">
                    <Target size={35} />
                </div>
            </header>

            <section className="skill-gap-selector">

                <label>Select a Job Role</label>

                <select
                    value={selectedJob}
                    onChange={(e) => setSelectedJob(e.target.value)}
                >
                    {jobs.map(job => (
                        <option
                            key={job.job_id}
                            value={job.job_id}
                        >
                            {job.job_title} - {job.company_name}
                        </option>
                    ))}
                </select>

            </section>

            {jobs.length === 0 ? (

                <div className="skill-details-card">
                    <h2>No job recommendations available</h2>
                    <p>
                        Upload your resume and add skills to discover
                        suitable job opportunities.
                    </p>
                </div>

            ) : gapLoading ? (

                <div className="loading-screen">
                    Loading required skills...
                </div>

            ) : (

                <>
                    {error && (
                        <div className="error-screen">{error}</div>
                    )}

                    <section className="skill-gap-summary">

                        <div className="gap-summary-card">
                            <div className="gap-icon purple">
                                <BriefcaseBusiness />
                            </div>
                            <p>Required Skills</p>
                            <h2>{totalRequired}</h2>
                        </div>

                        <div className="gap-summary-card">
                            <div className="gap-icon green">
                                <CheckCircle />
                            </div>
                            <p>Matching Skills</p>
                            <h2>{matchingSkills.length}</h2>
                        </div>

                        <div className="gap-summary-card">
                            <div className="gap-icon orange">
                                <AlertCircle />
                            </div>
                            <p>Missing Skills</p>
                            <h2>{missingSkills.length}</h2>
                        </div>

                    </section>

                    <section className="match-card">

                        <div className="match-card-heading">
                            <h2>Skill Match Percentage</h2>
                            <strong>{matchPercentage}%</strong>
                        </div>

                        <div className="progress-track">
                            <div
                                className="progress-fill"
                                style={{ width: `${matchPercentage}%` }}
                            />
                        </div>

                        <p>
                            {matchPercentage === 100
                                ? "Excellent! You have all the required skills for this job."
                                : "Keep learning to improve your job readiness."}
                        </p>

                    </section>

                    <section className="skill-details-grid">

                        <div className="skill-details-card">

                            <h2>
                                <CheckCircle color="#16a34a" />
                                Matching Skills
                            </h2>

                            <div className="skill-tags">
                                {matchingSkills.map(skill => (
                                    <span key={skill.skillId}>
                                        {skill.skillName}
                                    </span>
                                ))}
                            </div>

                            {matchingSkills.length === 0 && (
                                <p>No matching skills found.</p>
                            )}

                        </div>

                        <div className="skill-details-card">

                            <h2>
                                <AlertCircle color="#ea580c" />
                                Missing Skills
                            </h2>

                            <div className="missing-skill-tags">
                                {missingSkills.map(skill => (
                                    <span key={skill.skillId}>
                                        {skill.skillName}
                                    </span>
                                ))}
                            </div>

                            {missingSkills.length === 0 && (
                                <p>Great! No missing skills for this job.</p>
                            )}

                        </div>

                    </section>

                </>
            )}

        </div>
    );
}

export default SkillGapAnalysis;
