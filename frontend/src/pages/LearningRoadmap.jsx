
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
    BookOpen,
    Clock,
    CheckCircle,
    Circle,
    GraduationCap,
    Target,
    ArrowLeft
} from "lucide-react";

import {
    getJobRecommendations,
    getLearningRoadmap,
    getSavedLearningProgress,
    updateLearningProgress
} from "../services/dashboardService";

import "./LearningRoadmap.css";

function LearningRoadmap() {

    const navigate = useNavigate();

    // Get the currently logged-in student's ID
    const getStudentId = () => {
        try {
            const student = JSON.parse(
                localStorage.getItem("student") || "null"
            );

            return student?.studentId || null;

        } catch (error) {
            return null;
        }
    };

    const studentId = getStudentId();

    const [jobs, setJobs] = useState([]);
    const [selectedJob, setSelectedJob] = useState("");
    const [roadmap, setRoadmap] = useState([]);
    const [completedTopics, setCompletedTopics] = useState([]);
    const [loading, setLoading] = useState(true);
    const [roadmapLoading, setRoadmapLoading] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {

        const loadJobs = async () => {

            if (!studentId) {
                setError("Student session not found. Please log in again.");
                setLoading(false);
                return;
            }

            try {
                const result = await getJobRecommendations(studentId);
                const jobList = result.recommendations || [];

                setJobs(jobList);

                if (jobList.length > 0) {
                    setSelectedJob(String(jobList[0].job_id));
                }

            } catch (err) {
                console.error(err);
                setError("Unable to load job recommendations.");
            } finally {
                setLoading(false);
            }
        };

        loadJobs();

    }, []);

    useEffect(() => {

        if (!selectedJob || !studentId) return;

        const loadRoadmap = async () => {

            try {
                setRoadmapLoading(true);
                setError("");
                setCompletedTopics([]);

                const result = await getLearningRoadmap(
                    studentId,
                    selectedJob
                );

                const roadmapData = result.roadmap || [];

                setRoadmap(roadmapData);

                const savedProgress = await getSavedLearningProgress(
                    studentId,
                    selectedJob
                );

                const completed = savedProgress
                    .filter(item => item.isCompleted)
                    .map(item => `${item.skillName}::${item.topicName}`);

                setCompletedTopics(completed);

            } catch (err) {
                console.error(err);
                setError("Unable to load learning roadmap or saved progress.");
                setRoadmap([]);
                setCompletedTopics([]);
            } finally {
                setRoadmapLoading(false);
            }
        };

        loadRoadmap();

    }, [selectedJob]);

    const toggleTopic = async (skillName, topicName, isCompleted) => {

        try {

            const newStatus = !isCompleted;

            await updateLearningProgress(
                studentId,
                selectedJob,
                skillName,
                topicName,
                newStatus
            );

            const topicKey = `${skillName}::${topicName}`;

            setCompletedTopics(previous =>
                newStatus
                    ? previous.includes(topicKey)
                        ? previous
                        : [...previous, topicKey]
                    : previous.filter(item => item !== topicKey)
            );

        } catch (err) {
            console.error(err);
            setError("Unable to save learning progress.");
        }
    };

    if (loading) {
        return (
            <div className="loading-screen">
                Loading learning roadmap...
            </div>
        );
    }

    const totalTopics = roadmap.reduce(
        (total, item) => total + item.learning_topics.length,
        0
    );

    const progress = totalTopics > 0
        ? Math.round((completedTopics.length / totalTopics) * 100)
        : 0;

    return (
        <div className="learning-roadmap-page">

            <header className="roadmap-header">

                <div>
                    <h1>Personalized Learning Roadmap</h1>
                    <p>
                        Learn the skills you need to achieve your career goals.
                    </p>
                </div>

                <div
                    style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "15px",
                        flexWrap: "wrap"
                    }}
                >
                    <button
                        type="button"
                        onClick={() => navigate("/")}
                        style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "8px",
                            padding: "10px 16px",
                            border: "1px solid #2563eb",
                            borderRadius: "8px",
                            background: "#2563eb",
                            color: "#ffffff",
                            fontSize: "14px",
                            fontWeight: "600",
                            cursor: "pointer"
                        }}
                    >
                        <ArrowLeft size={18} />
                        Back to Dashboard
                    </button>

                    <div className="roadmap-header-icon">
                        <GraduationCap size={38} />
                    </div>
                </div>

            </header>

            <section className="roadmap-selector">

                <label>Select a Job Role</label>

                <select
                    value={selectedJob}
                    onChange={(e) => setSelectedJob(e.target.value)}
                >
                    {jobs.map(job => (
                        <option key={job.job_id} value={job.job_id}>
                            {job.job_title} - {job.company_name}
                        </option>
                    ))}
                </select>

            </section>

            {error && (
                <div className="error-screen">{error}</div>
            )}

            {roadmapLoading ? (

                <div className="loading-screen">
                    Loading your personalized roadmap...
                </div>

            ) : (

                <>
                    <section className="roadmap-progress-card">

                        <div className="roadmap-progress-heading">

                            <div>
                                <h2>
                                    <Target size={21} />
                                    Learning Progress
                                </h2>

                                <p>
                                    {completedTopics.length} of {totalTopics} topics completed
                                </p>
                            </div>

                            <strong>{progress}%</strong>

                        </div>

                        <div className="roadmap-progress-track">

                            <div
                                className="roadmap-progress-fill"
                                style={{ width: `${progress}%` }}
                            />

                        </div>

                    </section>

                    {roadmap.length > 0 ? (

                        <section className="roadmap-skills">

                            {roadmap.map((item, index) => {

                                const completed = item.learning_topics.filter(
                                    topic => completedTopics.includes(
                                        `${item.skill}::${topic}`
                                    )
                                ).length;

                                return (

                                    <div
                                        className="roadmap-skill-card"
                                        key={item.skill}
                                    >

                                        <div className="roadmap-skill-heading">

                                            <div className="roadmap-skill-icon">
                                                <BookOpen />
                                            </div>

                                            <div>
                                                <p>SKILL {index + 1}</p>
                                                <h2>{item.skill}</h2>
                                            </div>

                                        </div>

                                        <div className="roadmap-topic-count">
                                            <Clock size={16} />
                                            {completed}/{item.learning_topics.length} topics completed
                                        </div>

                                        <div className="roadmap-topics">

                                            {item.learning_topics.map(
                                                (topic, topicIndex) => {

                                                    const topicKey =
                                                        `${item.skill}::${topic}`;

                                                    const isCompleted =
                                                        completedTopics.includes(topicKey);

                                                    return (

                                                        <div
                                                            className={`roadmap-topic ${isCompleted ? "completed" : ""}`}
                                                            key={topicKey}
                                                            onClick={() => toggleTopic(
                                                                item.skill,
                                                                topic,
                                                                isCompleted
                                                            )}
                                                        >

                                                            {isCompleted ? (
                                                                <CheckCircle color="#16a34a" />
                                                            ) : (
                                                                <Circle color="#94a3b8" />
                                                            )}

                                                            <span>
                                                                {topicIndex + 1}. {topic}
                                                            </span>

                                                        </div>

                                                    );
                                                }
                                            )}

                                        </div>

                                    </div>

                                );
                            })}

                        </section>

                    ) : (

                        !error && (
                            <section className="roadmap-empty">

                                <div className="roadmap-empty-icon">
                                    <CheckCircle size={45} />
                                </div>

                                <h2>You're Career Ready!</h2>

                                <p>
                                    Great job! You already have all the skills
                                    required for this job role.
                                </p>

                                <p>
                                    No additional learning topics are required
                                    at the moment.
                                </p>

                            </section>
                        )

                    )}

                </>

            )}

        </div>
    );
}

export default LearningRoadmap;
