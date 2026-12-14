
package com.career.guidance.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "student_skills")
@IdClass(StudentSkillId.class)
public class StudentSkill {

    @Id
    @Column(name = "student_id")
    private Integer studentId;

    @Id
    @Column(name = "skill_id")
    private Integer skillId;

    @Column(name = "proficiency_level", length = 50)
    private String proficiencyLevel;

    public StudentSkill() {
    }

    public Integer getStudentId() {
        return studentId;
    }

    public void setStudentId(Integer studentId) {
        this.studentId = studentId;
    }

    public Integer getSkillId() {
        return skillId;
    }

    public void setSkillId(Integer skillId) {
        this.skillId = skillId;
    }

    public String getProficiencyLevel() {
        return proficiencyLevel;
    }

    public void setProficiencyLevel(String proficiencyLevel) {
        this.proficiencyLevel = proficiencyLevel;
    }
}
