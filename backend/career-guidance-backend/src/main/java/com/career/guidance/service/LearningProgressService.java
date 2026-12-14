
package com.career.guidance.service;

import com.career.guidance.entity.LearningProgress;
import com.career.guidance.repository.LearningProgressRepository;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class LearningProgressService {

    private final LearningProgressRepository repository;

    public LearningProgressService(LearningProgressRepository repository) {
        this.repository = repository;
    }

    public List<LearningProgress> getProgress(
            Integer studentId,
            Integer jobId) {

        return repository.findByStudentIdAndJobId(studentId, jobId);
    }

    public List<LearningProgress> getAllStudentProgress(
            Integer studentId) {

        return repository
                .findByStudentIdOrderByJobIdAscSkillNameAscTopicNameAsc(
                        studentId
                );
    }

    @Transactional
    public LearningProgress updateProgress(
            Integer studentId,
            Integer jobId,
            String skillName,
            String topicName,
            Boolean completed) {

        LearningProgress progress = repository
                .findByStudentIdAndJobId(studentId, jobId)
                .stream()
                .filter(item ->
                        item.getSkillName().equals(skillName)
                        && item.getTopicName().equals(topicName))
                .findFirst()
                .orElseGet(LearningProgress::new);

        progress.setStudentId(studentId);
        progress.setJobId(jobId);
        progress.setSkillName(skillName);
        progress.setTopicName(topicName);
        progress.setIsCompleted(completed);
        progress.setCompletedAt(
                Boolean.TRUE.equals(completed)
                        ? LocalDateTime.now()
                        : null
        );

        return repository.save(progress);
    }
}
