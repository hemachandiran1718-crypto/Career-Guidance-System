
package com.career.guidance.dto;

public class AdminDashboardResponse {

    private long totalStudents;
    private long totalJobs;
    private long totalApplications;
    private long totalAdmins;

    public AdminDashboardResponse() {
    }

    public AdminDashboardResponse(long totalStudents, long totalJobs,
                                  long totalApplications, long totalAdmins) {
        this.totalStudents = totalStudents;
        this.totalJobs = totalJobs;
        this.totalApplications = totalApplications;
        this.totalAdmins = totalAdmins;
    }

    public long getTotalStudents() {
        return totalStudents;
    }

    public void setTotalStudents(long totalStudents) {
        this.totalStudents = totalStudents;
    }

    public long getTotalJobs() {
        return totalJobs;
    }

    public void setTotalJobs(long totalJobs) {
        this.totalJobs = totalJobs;
    }

    public long getTotalApplications() {
        return totalApplications;
    }

    public void setTotalApplications(long totalApplications) {
        this.totalApplications = totalApplications;
    }

    public long getTotalAdmins() {
        return totalAdmins;
    }

    public void setTotalAdmins(long totalAdmins) {
        this.totalAdmins = totalAdmins;
    }
}
