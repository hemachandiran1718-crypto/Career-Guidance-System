
package com.career.guidance.repository;

import com.career.guidance.entity.SkillAssessment;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface SkillAssessmentRepository
        extends JpaRepository<SkillAssessment, Integer> {

    List<SkillAssessment> findByStudentIdOrderByAssessedAtDesc(
            Integer studentId
    );

    List<SkillAssessment> findByStudentIdAndSkillIdOrderByAssessedAtDesc(
            Integer studentId,
            Integer skillId
    );
}
