
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import {
    ClipboardCheck,
    Target,
    TrendingUp,
    Award,
    BookOpen
} from "lucide-react";
import "./AssessmentPerformance.css";

const API =
    import.meta.env.VITE_API_BASE_URL || "http://localhost:8080";

function AssessmentPerformance() {

    const navigate = useNavigate();

    const [skills, setSkills] = useState([]);
    const [history, setHistory] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {

        const loadAssessmentData = async () => {

            try {

                const student = JSON.parse(
                    localStorage.getItem("student") || "null"
                );

                const studentId = student?.studentId ?? student?.id;

                if (!studentId) {
                    setLoading(false);
                    return;
                }

                const [skillsResponse, historyResponse] =
                    await Promise.all([
                        axios.get(`${API}/api/students/${studentId}/skills`),
                        axios.get(`${API}/api/skill-assessments/history/${studentId}`)
                    ]);

                setSkills(skillsResponse.data || []);
                setHistory(historyResponse.data || []);

            } catch (error) {

                console.error(
                    "Unable to load assessment performance:",
                    error
                );

            } finally {
                setLoading(false);
            }
        };

        loadAssessmentData();

    }, []);

    const assessedSkillCount = new Set(
        history.map(item => item.skillId)
    ).size;

    const averageScore = history.length > 0
        ? Math.round(
            history.reduce(
                (total, item) => total + Number(item.score || 0),
                0
            ) / history.length
        )
        : 0;

    const beginnerCount = skills.filter(
        skill => skill.proficiencyLevel === "Beginner"
    ).length;

    const intermediateCount = skills.filter(
        skill => skill.proficiencyLevel === "Intermediate"
    ).length;

    const advancedCount = skills.filter(
        skill => skill.proficiencyLevel === "Advanced"
    ).length;

    const latestAssessment = [...history].sort(
        (a, b) =>
            new Date(b.assessedAt) - new Date(a.assessedAt)
    )[0];

    const latestSkill = latestAssessment
        ? skills.find(
            skill =>
                Number(skill.skillId) === Number(latestAssessment.skillId)
        )
        : null;

    if (loading) {
        return (
            <section className="assessment-performance">
                <p>Loading assessment performance...</p>
            </section>
        );
    }

    return (

        <section className="assessment-performance">

            <div className="assessment-header">

                <div>
                    <h2>Assessment Performance</h2>
                    <p>
                        Track your technical skills and assessment progress.
                    </p>
                </div>

                <button
                    onClick={() => navigate("/skill-assessment")}
                >
                    <ClipboardCheck size={18} />
                    Take Assessment
                </button>

            </div>

            <div className="assessment-stats">

                <div className="assessment-stat-card">

                    <div className="assessment-stat-icon purple">
                        <Target />
                    </div>

                    <p>Skills Assessed</p>
                    <h2>{assessedSkillCount}</h2>
                    <span>Unique skills tested</span>

                </div>

                <div className="assessment-stat-card">

                    <div className="assessment-stat-icon blue">
                        <TrendingUp />
                    </div>

                    <p>Average Score</p>
                    <h2>{averageScore}%</h2>
                    <span>Across all attempts</span>

                </div>

                <div className="assessment-stat-card">

                    <div className="assessment-stat-icon green">
                        <Award />
                    </div>

                    <p>Advanced Skills</p>
                    <h2>{advancedCount}</h2>
                    <span>Skills at advanced level</span>

                </div>

                <div className="assessment-stat-card">

                    <div className="assessment-stat-icon orange">
                        <BookOpen />
                    </div>

                    <p>Total Assessments</p>
                    <h2>{history.length}</h2>
                    <span>Completed attempts</span>

                </div>

            </div>

            <div className="assessment-details">

                <div className="proficiency-card">

                    <h3>Skill Proficiency Overview</h3>

                    <div className="proficiency-row">
                        <span>Beginner</span>
                        <strong>{beginnerCount}</strong>
                    </div>

                    <div className="proficiency-row">
                        <span>Intermediate</span>
                        <strong>{intermediateCount}</strong>
                    </div>

                    <div className="proficiency-row">
                        <span>Advanced</span>
                        <strong>{advancedCount}</strong>
                    </div>

                    <div className="proficiency-row">
                        <span>Not Assessed</span>
                        <strong>
                            {skills.filter(
                                skill =>
                                    !skill.proficiencyLevel ||
                                    skill.proficiencyLevel === "Not Assessed"
                            ).length}
                        </strong>
                    </div>

                </div>

                <div className="latest-assessment-card">

                    <h3>Latest Assessment</h3>

                    {latestAssessment ? (

                        <>
                            <h2>
                                {latestAssessment.skillName ||
                                    latestSkill?.skillName ||
                                    "Technical Skill"}
                            </h2>

                            <div className="latest-score">
                                {Number(latestAssessment.score).toFixed(0)}%
                            </div>

                            <p>
                                Correct Answers:{" "}
                                <strong>
                                    {latestAssessment.correctAnswers}/
                                    {latestAssessment.totalQuestions}
                                </strong>
                            </p>

                            <p>
                                Proficiency:{" "}
                                <strong>
                                    {latestAssessment.proficiencyLevel}
                                </strong>
                            </p>

                            <p>
                                Date:{" "}
                                {new Date(
                                    latestAssessment.assessedAt
                                ).toLocaleDateString()}
                            </p>
                        </>

                    ) : (

                        <div className="no-assessment">
                            <ClipboardCheck size={35} />
                            <p>You haven't completed an assessment yet.</p>

                            <button
                                onClick={() =>
                                    navigate("/skill-assessment")
                                }
                            >
                                Start Your First Assessment
                            </button>
                        </div>

                    )}

                </div>

            </div>

        </section>
    );
}

export default AssessmentPerformance;
