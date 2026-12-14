package com.career.guidance.controller;

import com.career.guidance.dto.LearningRoadmapResponse;
import com.career.guidance.service.LearningRoadmapService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/roadmap")
public class LearningRoadmapController {

    private final LearningRoadmapService learningRoadmapService;

    public LearningRoadmapController(
            LearningRoadmapService learningRoadmapService) {
        this.learningRoadmapService = learningRoadmapService;
    }

    @GetMapping("/{studentId}/{jobId}")
    public LearningRoadmapResponse getLearningRoadmap(
            @PathVariable Integer studentId,
            @PathVariable Integer jobId) {

        return learningRoadmapService.getLearningRoadmap(
                studentId, jobId);
    }
}