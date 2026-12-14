
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import {
    ArrowLeft,
    ArrowRight,
    CheckCircle,
    CircleHelp,
    Clock,
    Trophy,
    RotateCcw,
    BookOpen
} from "lucide-react";
import "./SkillAssessment.css";

const API =
    import.meta.env.VITE_API_BASE_URL || "http://localhost:8080";

function SkillAssessment() {
    const navigate = useNavigate();

    const [studentId, setStudentId] = useState(null);
    const [skills, setSkills] = useState([]);
    const [selectedSkill, setSelectedSkill] = useState(null);
    const [questions, setQuestions] = useState([]);
    const [answers, setAnswers] = useState({});
    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [history, setHistory] = useState([]);
    const [result, setResult] = useState(null);

    const [loading, setLoading] = useState(true);
    const [quizLoading, setQuizLoading] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        initializeAssessment();
    }, []);

    const initializeAssessment = async () => {
        try {
            const savedStudent = localStorage.getItem("student");

            if (!savedStudent) {
                navigate("/login");
                return;
            }

            const student = JSON.parse(savedStudent);
            const id = student.studentId ?? student.id;

            if (!id) {
                setError("Student ID not found. Please login again.");
                setLoading(false);
                return;
            }

            setStudentId(id);

            const [skillsResponse, historyResponse] = await Promise.all([
                axios.get(`${API}/api/students/${id}/skills`),
                axios.get(`${API}/api/skill-assessments/history/${id}`)
            ]);

            setSkills(skillsResponse.data);
            setHistory(historyResponse.data);

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to load assessment details. Check whether the backend is running."
            );
        } finally {
            setLoading(false);
        }
    };

    const startAssessment = async (skill) => {
        try {
            setQuizLoading(true);
            setError("");
            setResult(null);
            setAnswers({});
            setCurrentQuestion(0);
            setSelectedSkill(skill);
            setQuestions([]);

            const response = await axios.get(
                `${API}/api/skill-assessments/questions/${studentId}/${skill.skillId}`
            );

            setQuestions(response.data);

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to load questions for this skill."
            );
            setSelectedSkill(null);
        } finally {
            setQuizLoading(false);
        }
    };

    const selectAnswer = (answerIndex) => {
        setAnswers((previous) => ({
            ...previous,
            [currentQuestion]: answerIndex
        }));
    };

    const goToQuestion = (index) => {
        if (index >= 0 && index < questions.length) {
            setCurrentQuestion(index);
        }
    };

    const submitAssessment = async () => {
        if (Object.keys(answers).length !== questions.length) {
            setError("Please answer all questions before submitting.");
            return;
        }

        try {
            setSubmitting(true);
            setError("");

            const answerList = questions.map(
                (_, index) => answers[index]
            );

            const response = await axios.post(
                `${API}/api/skill-assessments/submit`,
                {
                    studentId,
                    skillId: selectedSkill.skillId,
                    answers: answerList
                }
            );

            setResult(response.data);

            const historyResponse = await axios.get(
                `${API}/api/skill-assessments/history/${studentId}`
            );

            setHistory(historyResponse.data);

            setQuestions([]);
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Assessment submission failed. Please try again."
            );
        } finally {
            setSubmitting(false);
        }
    };

    const resetAssessment = () => {
        setSelectedSkill(null);
        setQuestions([]);
        setAnswers({});
        setCurrentQuestion(0);
        setResult(null);
        setError("");
    };

    const getProficiencyClass = (level) => {
        if (level === "Advanced") return "advanced";
        if (level === "Intermediate") return "intermediate";
        return "beginner";
    };

    if (loading) {
        return (
            <div className="assessment-loading">
                Loading skill assessments...
            </div>
        );
    }

    const answeredCount = Object.keys(answers).length;
    const current = questions[currentQuestion];

    return (
        <div className="assessment-page">

            <div className="assessment-header">
                <button
                    className="assessment-back"
                    onClick={() => navigate("/")}
                >
                    <ArrowLeft size={18} />
                    Dashboard
                </button>

                <div>
                    <h1>Skill Assessment</h1>
                    <p>
                        Test your technical knowledge and discover
                        your proficiency level.
                    </p>
                </div>
            </div>

            {error && (
                <div className="assessment-error">
                    {error}
                </div>
            )}

            {!selectedSkill && !result && (
                <>
                    <div className="assessment-section-title">
                        <BookOpen size={22} />
                        <h2>Select a Skill</h2>
                    </div>

                    <div className="assessment-skill-grid">
                        {skills.map((skill) => (
                            <div
                                className="assessment-skill-card"
                                key={skill.skillId}
                            >
                                <div className="skill-card-icon">
                                    <BookOpen size={25} />
                                </div>

                                <h3>{skill.skillName}</h3>

                                <p>{skill.category}</p>

                                <div className="skill-card-level">
                                    Current Level:{" "}
                                    <strong>
                                        {skill.proficiencyLevel || "Not Assessed"}
                                    </strong>
                                </div>

                                <button
                                    onClick={() => startAssessment(skill)}
                                    disabled={quizLoading}
                                >
                                    Start Assessment
                                    <ArrowRight size={17} />
                                </button>
                            </div>
                        ))}
                    </div>

                    {skills.length === 0 && (
                        <div className="assessment-empty">
                            No skills are assigned to your profile.
                            Upload your resume or add skills first.
                        </div>
                    )}
                </>
            )}

            {selectedSkill && questions.length > 0 && !result && (
                <div className="assessment-quiz">

                    <div className="quiz-top">
                        <div>
                            <span className="quiz-label">
                                ASSESSMENT
                            </span>
                            <h2>{selectedSkill.skillName}</h2>
                        </div>

                        <div className="quiz-count">
                            <CircleHelp size={18} />
                            {currentQuestion + 1} / {questions.length}
                        </div>
                    </div>

                    <div className="quiz-progress">
                        <div
                            style={{
                                width: `${((currentQuestion + 1) / questions.length) * 100}%`
                            }}
                        />
                    </div>

                    <div className="quiz-question-card">

                        <div className="question-number">
                            Question {currentQuestion + 1}
                        </div>

                        <h3>{current.question}</h3>

                        <div className="quiz-options">
                            {current.options.map((option, index) => (
                                <button
                                    key={index}
                                    className={`quiz-option ${
                                        answers[currentQuestion] === index
                                            ? "selected"
                                            : ""
                                    }`}
                                    onClick={() => selectAnswer(index)}
                                >
                                    <span className="option-letter">
                                        {String.fromCharCode(65 + index)}
                                    </span>
                                    <span>{option}</span>

                                    {answers[currentQuestion] === index && (
                                        <CheckCircle size={19} />
                                    )}
                                </button>
                            ))}
                        </div>

                    </div>

                    <div className="quiz-footer">

                        <span className="answered-count">
                            {answeredCount} of {questions.length} answered
                        </span>

                        <div className="quiz-navigation">
                            <button
                                className="quiz-previous"
                                onClick={() => goToQuestion(currentQuestion - 1)}
                                disabled={currentQuestion === 0}
                            >
                                <ArrowLeft size={17} />
                                Previous
                            </button>

                            {currentQuestion < questions.length - 1 ? (
                                <button
                                    className="quiz-next"
                                    onClick={() => goToQuestion(currentQuestion + 1)}
                                >
                                    Next
                                    <ArrowRight size={17} />
                                </button>
                            ) : (
                                <button
                                    className="quiz-submit"
                                    onClick={submitAssessment}
                                    disabled={
                                        submitting ||
                                        answeredCount !== questions.length
                                    }
                                >
                                    {submitting
                                        ? "Submitting..."
                                        : "Submit Assessment"}
                                </button>
                            )}
                        </div>
                    </div>

                    <div className="quiz-question-numbers">
                        {questions.map((question, index) => (
                            <button
                                key={question.questionId}
                                className={`
                                    ${currentQuestion === index ? "active" : ""}
                                    ${answers[index] !== undefined ? "answered" : ""}
                                `}
                                onClick={() => goToQuestion(index)}
                            >
                                {index + 1}
                            </button>
                        ))}
                    </div>

                </div>
            )}

            {quizLoading && (
                <div className="assessment-loading">
                    Loading questions...
                </div>
            )}

            {result && (
                <div className="assessment-result">

                    <div className="result-icon">
                        <Trophy size={42} />
                    </div>

                    <h2>Assessment Completed!</h2>
                    <p>{result.skillName} Assessment Result</p>

                    <div className="result-score">
                        {result.score}%
                    </div>

                    <div className="result-details">
                        <div>
                            <strong>{result.correctAnswers}</strong>
                            <span>Correct Answers</span>
                        </div>

                        <div>
                            <strong>{result.totalQuestions}</strong>
                            <span>Total Questions</span>
                        </div>
                    </div>

                    <div className={`result-level ${getProficiencyClass(result.proficiencyLevel)}`}>
                        {result.proficiencyLevel}
                    </div>

                    <p className="result-message">
                        {result.message}
                    </p>

                    <button
                        className="result-retry"
                        onClick={resetAssessment}
                    >
                        <RotateCcw size={18} />
                        Back to Skills
                    </button>

                </div>
            )}

            {!result && !selectedSkill && (
                <div className="assessment-history">
                    <div className="history-heading">
                        <Clock size={21} />
                        <h2>Assessment History</h2>
                    </div>

                    {history.length > 0 ? (
                        <div className="history-table-wrapper">
                            <table className="history-table">
                                <thead>
                                    <tr>
                                        <th>Skill</th>
                                        <th>Score</th>
                                        <th>Correct</th>
                                        <th>Proficiency</th>
                                        <th>Date</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {history.map((item) => {
                                        const skill = skills.find(
                                            (s) => s.skillId === item.skillId
                                        );

                                        return (
                                            <tr key={item.assessmentId}>
                                                <td>{skill?.skillName || `Skill ${item.skillId}`}</td>
                                                <td>{item.score}%</td>
                                                <td>
                                                    {item.correctAnswers}/{item.totalQuestions}
                                                </td>
                                                <td>
                                                    <span className={`history-level ${getProficiencyClass(item.proficiencyLevel)}`}>
                                                        {item.proficiencyLevel}
                                                    </span>
                                                </td>
                                                <td>
                                                    {item.assessedAt
                                                        ? new Date(item.assessedAt).toLocaleDateString()
                                                        : "-"}
                                                </td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>
                    ) : (
                        <p className="history-empty">
                            You have not completed any assessments yet.
                        </p>
                    )}
                </div>
            )}

        </div>
    );
}

export default SkillAssessment;
