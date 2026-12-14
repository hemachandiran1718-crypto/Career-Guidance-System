
package com.career.guidance.dto;

import java.util.List;

public class RecommendationResponse {

    private Integer student_id;
    private Integer total_jobs;
    private List<JobRecommendation> recommendations;

    public RecommendationResponse() {
    }

    public Integer getStudent_id() {
        return student_id;
    }

    public void setStudent_id(Integer student_id) {
        this.student_id = student_id;
    }

    public Integer getTotal_jobs() {
        return total_jobs;
    }

    public void setTotal_jobs(Integer total_jobs) {
        this.total_jobs = total_jobs;
    }

    public List<JobRecommendation> getRecommendations() {
        return recommendations;
    }

    public void setRecommendations(List<JobRecommendation> recommendations) {
        this.recommendations = recommendations;
    }
}
