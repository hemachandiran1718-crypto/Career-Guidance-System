import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import ManageStudents from "./pages/ManageStudents";
import StudentDashboard from "./pages/StudentDashboard";
import SkillGapAnalysis from "./pages/SkillGapAnalysis";
import LearningRoadmap from "./pages/LearningRoadmap";
import ResumeUpload from "./pages/ResumeUpload";
import Login from "./pages/Login";
import Register from "./pages/Register";
import MyApplications from "./pages/MyApplications";
import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";
import ManageJobs from "./pages/ManageJobs";
import ManageApplications from "./pages/ManageApplications";
import SkillAssessment from "./pages/SkillAssessment";

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/admin/login" element={<AdminLogin />} />
                <Route path="/admin/dashboard" element={<AdminDashboard />} />
                <Route path="/" element={<StudentDashboard />} />
                <Route path="/skill-gap" element={<SkillGapAnalysis />} />
                <Route path="/learning-roadmap" element={<LearningRoadmap />} />
                <Route path="/resume-upload" element={<ResumeUpload />} />
                <Route path="/my-applications" element={<MyApplications />} />
                <Route path="*" element={<Navigate to="/login" replace />} />
                <Route path="/admin/manage-jobs" element={<ManageJobs />} />
                <Route path="/admin/manage-students" element={<ManageStudents />} />
                <Route path="/admin/manage-applications" element={<ManageApplications />} />
                <Route path="/skill-assessment" element={<SkillAssessment />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;