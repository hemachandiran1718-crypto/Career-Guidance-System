
package com.career.guidance.controller;

import com.career.guidance.entity.LearningProgress;
import com.career.guidance.service.LearningProgressService;

import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/learning-progress")
public class LearningProgressController {

    private final LearningProgressService service;

    public LearningProgressController(LearningProgressService service) {
        this.service = service;
    }

    @GetMapping("/{studentId}/{jobId}")
    public List<LearningProgress> getProgress(
            @PathVariable Integer studentId,
            @PathVariable Integer jobId) {

        return service.getProgress(studentId, jobId);
    }

    @GetMapping("/student/{studentId}")
    public List<LearningProgress> getAllStudentProgress(
            @PathVariable Integer studentId) {

        return service.getAllStudentProgress(studentId);
    }

    @PutMapping("/{studentId}/{jobId}")
    public LearningProgress updateProgress(
            @PathVariable Integer studentId,
            @PathVariable Integer jobId,
            @RequestBody LearningProgressRequest request) {

        return service.updateProgress(
                studentId,
                jobId,
                request.skillName(),
                request.topicName(),
                request.completed()
        );
    }

    public record LearningProgressRequest(
            String skillName,
            String topicName,
            Boolean completed
    ) {
    }
}
