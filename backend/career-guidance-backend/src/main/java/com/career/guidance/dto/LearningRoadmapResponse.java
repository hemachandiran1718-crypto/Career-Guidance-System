package com.career.guidance.dto;

import java.util.List;

public class LearningRoadmapResponse {

    private Integer student_id;
    private Integer job_id;
    private List<RoadmapItem> roadmap;

    public LearningRoadmapResponse() {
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

    public List<RoadmapItem> getRoadmap() {
        return roadmap;
    }

    public void setRoadmap(List<RoadmapItem> roadmap) {
        this.roadmap = roadmap;
    }

    public static class RoadmapItem {

        private String skill;
        private List<String> learning_topics;

        public RoadmapItem() {
        }

        public String getSkill() {
            return skill;
        }

        public void setSkill(String skill) {
            this.skill = skill;
        }

        public List<String> getLearning_topics() {
            return learning_topics;
        }

        public void setLearning_topics(List<String> learning_topics) {
            this.learning_topics = learning_topics;
        }
    }
}