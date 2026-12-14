
package com.career.guidance.repository;

import com.career.guidance.entity.StudentSkill;
import com.career.guidance.entity.StudentSkillId;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Map;
import java.util.Optional;

public interface StudentSkillRepository
        extends JpaRepository<StudentSkill, StudentSkillId> {

    @Query(value = """
            SELECT s.skill_id AS skillId,
                   s.skill_name AS skillName,
                   s.category AS category,
                   ss.proficiency_level AS proficiencyLevel
            FROM student_skills ss
            JOIN skills s ON ss.skill_id = s.skill_id
            WHERE ss.student_id = :studentId
            ORDER BY s.skill_name
            """, nativeQuery = true)
    List<Map<String, Object>> findSkillsByStudentId(
            @Param("studentId") Integer studentId
    );

    Optional<StudentSkill> findByStudentIdAndSkillId(
            Integer studentId,
            Integer skillId
    );
}
