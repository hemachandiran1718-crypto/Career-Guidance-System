
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { Plus, Pencil, Trash2, X, ArrowLeft } from "lucide-react";
import { getAllJobs } from "../services/dashboardService";
import "./ManageJobs.css";

const API = `${import.meta.env.VITE_API_BASE_URL || "http://localhost:8080"}/api/jobs`;

const emptyForm = {
    jobTitle: "",
    companyName: "",
    location: "",
    jobDescription: "",
    salary: "",
    experienceRequired: "",
    jobType: "Full-time"
};

function ManageJobs() {
    const navigate = useNavigate();

    const [jobs, setJobs] = useState([]);
    const [form, setForm] = useState(emptyForm);
    const [editingId, setEditingId] = useState(null);
    const [showForm, setShowForm] = useState(false);
    const [message, setMessage] = useState("");

    const loadJobs = async () => {
        try {
            const data = await getAllJobs();
            setJobs(data);
        } catch (error) {
            setMessage("Unable to load jobs.");
        }
    };

    useEffect(() => {
        loadJobs();
    }, []);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const jobData = {
                ...form,
                salary: form.salary === "" ? null : Number(form.salary)
            };

            if (editingId) {
                await axios.put(`${API}/${editingId}`, jobData);
                setMessage("Job updated successfully!");
            } else {
                await axios.post(API, jobData);
                setMessage("Job added successfully!");
            }

            setForm(emptyForm);
            setEditingId(null);
            setShowForm(false);
            loadJobs();
        } catch (error) {
            setMessage(error.response?.data?.message || "Unable to save job.");
        }
    };

    const handleEdit = (job) => {
        setForm({
            jobTitle: job.jobTitle || "",
            companyName: job.companyName || "",
            location: job.location || "",
            jobDescription: job.jobDescription || "",
            salary: job.salary ?? "",
            experienceRequired: job.experienceRequired || "",
            jobType: job.jobType || "Full-time"
        });

        setEditingId(job.jobId);
        setShowForm(true);
        setMessage("");
    };

    const handleDelete = async (jobId) => {
        if (!window.confirm("Are you sure you want to delete this job?")) {
            return;
        }

        try {
            await axios.delete(`${API}/${jobId}`);
            setMessage("Job deleted successfully!");
            loadJobs();
        } catch (error) {
            setMessage("Unable to delete job.");
        }
    };

    const handleCancel = () => {
        setForm(emptyForm);
        setEditingId(null);
        setShowForm(false);
    };

    return (
        <div className="manage-jobs-page">
            <div className="manage-jobs-header">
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

                    <h1>Manage Jobs</h1>
                    <p>Add, update and manage job opportunities</p>
                </div>

                <button onClick={() => {
                    setForm(emptyForm);
                    setEditingId(null);
                    setShowForm(true);
                }}>
                    <Plus size={18} /> Add New Job
                </button>
            </div>

            {message && <p className="job-message">{message}</p>}

            {showForm && (
                <form className="job-form" onSubmit={handleSubmit}>
                    <div className="job-form-header">
                        <h2>{editingId ? "Edit Job" : "Add New Job"}</h2>
                        <button type="button" onClick={handleCancel}>
                            <X size={20} />
                        </button>
                    </div>

                    <label>Job Title</label>
                    <input name="jobTitle" value={form.jobTitle}
                        onChange={handleChange} required />

                    <label>Company Name</label>
                    <input name="companyName" value={form.companyName}
                        onChange={handleChange} required />

                    <label>Location</label>
                    <input name="location" value={form.location}
                        onChange={handleChange} required />

                    <label>Job Description</label>
                    <textarea name="jobDescription" value={form.jobDescription}
                        onChange={handleChange} required />

                    <label>Salary</label>
                    <input type="number" name="salary" value={form.salary}
                        onChange={handleChange} min="0" />

                    <label>Experience Required</label>
                    <input name="experienceRequired"
                        value={form.experienceRequired}
                        onChange={handleChange} required />

                    <label>Job Type</label>
                    <select name="jobType" value={form.jobType}
                        onChange={handleChange}>
                        <option>Full-time</option>
                        <option>Part-time</option>
                        <option>Internship</option>
                        <option>Remote</option>
                    </select>

                    <button type="submit">
                        {editingId ? "Update Job" : "Save Job"}
                    </button>
                    <button type="button" onClick={handleCancel}>
                        Cancel
                    </button>
                </form>
            )}

            <div className="jobs-table-container">
                <h2>All Jobs ({jobs.length})</h2>

                <table className="jobs-table">
                    <thead>
                        <tr>
                            <th>Job Title</th>
                            <th>Company</th>
                            <th>Location</th>
                            <th>Job Type</th>
                            <th>Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {jobs.map(job => (
                            <tr key={job.jobId}>
                                <td>{job.jobTitle}</td>
                                <td>{job.companyName}</td>
                                <td>{job.location}</td>
                                <td>{job.jobType}</td>
                                <td>
                                    <button onClick={() => handleEdit(job)}>
                                        <Pencil size={16} />
                                    </button>
                                    <button onClick={() => handleDelete(job.jobId)}>
                                        <Trash2 size={16} />
                                    </button>
                                </td>
                            </tr>
                        ))}

                        {jobs.length === 0 && (
                            <tr>
                                <td colSpan="5">No jobs found.</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default ManageJobs;
