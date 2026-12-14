package com.career.guidance.dto;

import java.util.List;

public class SkillGapResponse {

    private Integer student_id;
    private Integer job_id;
    private List<String> missing_skills;
    private Integer total_missing_skills;

    public SkillGapResponse() {
    }

    public Integer getStudent_id() {
        return student_id;
    }

    public void setStudent_id(Integer student_id) {
        this.student_id = student_id;
    }

    public Integer getJob_id() {
        return job_id;
    }

    public void setJob_id(Integer job_id) {
        this.job_id = job_id;
    }

    public List<String> getMissing_skills() {
        return missing_skills;
    }

    public void setMissing_skills(List<String> missing_skills) {
        this.missing_skills = missing_skills;
    }

    public Integer getTotal_missing_skills() {
        return total_missing_skills;
    }

    public void setTotal_missing_skills(Integer total_missing_skills) {
        this.total_missing_skills = total_missing_skills;
    }
}