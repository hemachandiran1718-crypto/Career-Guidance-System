
import axios from "axios";

// Backend API configuration
const API_BASE_URL =
    import.meta.env.VITE_API_BASE_URL || "http://localhost:8080";

export const getStudentProfile = async (studentId) => {
    const response = await axios.get(
        `${API_BASE_URL}/api/students/${studentId}`
    );
    return response.data;
};

export const getJobRecommendations = async (studentId) => {
    const response = await axios.get(
        `${API_BASE_URL}/api/recommendations/${studentId}`
    );
    return response.data;
};

export const getStudentApplications = async (studentId) => {
    const response = await axios.get(
        `${API_BASE_URL}/api/applications/student/${studentId}`
    );
    return response.data;
};

export const getStudentSkills = async (studentId) => {
    const response = await axios.get(
        `${API_BASE_URL}/api/students/${studentId}/skills`
    );
    return response.data;
};

export const getSkillGap = async (studentId, jobId) => {
    const response = await axios.get(
        `${API_BASE_URL}/api/skill-gaps/${studentId}/${jobId}`
    );
    return response.data;
};

export const getJobRequiredSkills = async (jobId) => {
    const response = await axios.get(
        `${API_BASE_URL}/api/students/jobs/${jobId}/required-skills`
    );
    return response.data;
};

export const getLearningRoadmap = async (studentId, jobId) => {
    const response = await axios.get(
        `${API_BASE_URL}/api/roadmap/${studentId}/${jobId}`
    );
    return response.data;
};

export const getSavedLearningProgress = async (studentId, jobId) => {
    const response = await axios.get(
        `${API_BASE_URL}/api/learning-progress/${studentId}/${jobId}`
    );
    return response.data;
};

export const updateLearningProgress = async (
    studentId,
    jobId,
    skillName,
    topicName,
    completed
) => {
    const response = await axios.put(
        `${API_BASE_URL}/api/learning-progress/${studentId}/${jobId}`,
        {
            skillName,
            topicName,
            completed
        }
    );
    return response.data;
};

export const applyForJob = async (studentId, jobId) => {
    const response = await axios.post(
        `${API_BASE_URL}/api/applications/apply/${studentId}/${jobId}`
    );

    return response.data;
};

export const getAllJobs = async () => {
    const response = await axios.get(`${API_BASE_URL}/api/jobs`);
    return response.data;
};

export const getAllApplications = async () => {
    const response = await axios.get(`${API_BASE_URL}/api/applications`);
    return response.data;
};

export const updateApplicationStatus = async (applicationId, status) => {
    const response = await axios.put(
        `${API_BASE_URL}/api/applications/${applicationId}/status`,
        null,
        {
            params: { status }
        }
    );

    return response.data;
};

export const getStudentResumes = async (studentId) => {
    const response = await axios.get(
        `${API_BASE_URL}/api/resumes/student/${studentId}`
    );

    return response.data;
};

export const getAdminStudentSkills = async (studentId) => {
    const response = await axios.get(
        `${API_BASE_URL}/api/student-skills/${studentId}`
    );

    return response.data;
};

export const getAdminStudentLearningProgress = async (studentId) => {
    const response = await axios.get(
        `${API_BASE_URL}/api/learning-progress/student/${studentId}`
    );

    return response.data;
};
