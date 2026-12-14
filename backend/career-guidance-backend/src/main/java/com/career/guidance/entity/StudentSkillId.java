
package com.career.guidance.entity;

import java.io.Serializable;
import java.util.Objects;

public class StudentSkillId implements Serializable {

    private Integer studentId;
    private Integer skillId;

    public StudentSkillId() {
    }

    public StudentSkillId(Integer studentId, Integer skillId) {
        this.studentId = studentId;
        this.skillId = skillId;
    }

    @Override
    public boolean equals(Object object) {
        if (this == object) return true;

        if (!(object instanceof StudentSkillId)) return false;

        StudentSkillId that = (StudentSkillId) object;

        return Objects.equals(studentId, that.studentId)
                && Objects.equals(skillId, that.skillId);
    }

    @Override
    public int hashCode() {
        return Objects.hash(studentId, skillId);
    }
}
