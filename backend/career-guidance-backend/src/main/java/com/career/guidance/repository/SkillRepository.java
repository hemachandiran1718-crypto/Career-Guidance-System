
package com.career.guidance.repository;

import com.career.guidance.entity.Skill;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface SkillRepository extends JpaRepository<Skill, Integer> {

    @Query(value = """
            SELECT s.*
            FROM skills s
            JOIN student_skills ss ON s.skill_id = ss.skill_id
            WHERE ss.student_id = :studentId
            """, nativeQuery = true)
    List<Skill> findSkillsByStudentId(@Param("studentId") Integer studentId);

    @Query(value = """
            SELECT s.*
            FROM skills s
            JOIN job_skills js ON s.skill_id = js.skill_id
            WHERE js.job_id = :jobId
            """, nativeQuery = true)
    List<Skill> findSkillsByJobId(@Param("jobId") Integer jobId);
}
