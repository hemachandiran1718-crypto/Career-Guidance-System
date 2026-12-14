
package com.career.guidance.repository;

import com.career.guidance.entity.LearningProgress;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface LearningProgressRepository
        extends JpaRepository<LearningProgress, Integer> {

    List<LearningProgress> findByStudentIdAndJobId(
        Integer studentId,
        Integer jobId
    );

    List<LearningProgress> findByStudentIdOrderByJobIdAscSkillNameAscTopicNameAsc(
        Integer studentId
    );
}
