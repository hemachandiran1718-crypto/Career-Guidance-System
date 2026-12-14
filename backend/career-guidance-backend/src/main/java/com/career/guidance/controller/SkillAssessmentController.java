
package com.career.guidance.controller;

import com.career.guidance.dto.SkillAssessmentQuestion;
import com.career.guidance.dto.SkillAssessmentRequest;
import com.career.guidance.dto.SkillAssessmentResponse;
import com.career.guidance.entity.SkillAssessment;
import com.career.guidance.service.SkillAssessmentService;

import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/skill-assessments")
@CrossOrigin(origins = "http://localhost:5173")
public class SkillAssessmentController {

    private final SkillAssessmentService service;

    public SkillAssessmentController(SkillAssessmentService service) {
        this.service = service;
    }

    @GetMapping("/questions/{studentId}/{skillId}")
    public List<SkillAssessmentQuestion> getQuestions(
            @PathVariable Integer studentId,
            @PathVariable Integer skillId
    ) {
        return service.getQuestions(studentId, skillId);
    }

    @PostMapping("/submit")
    public SkillAssessmentResponse submitAssessment(
            @RequestBody SkillAssessmentRequest request
    ) {
        return service.submitAssessment(request);
    }

    @GetMapping("/history/{studentId}")
    public List<SkillAssessment> getAssessmentHistory(
            @PathVariable Integer studentId
    ) {
        return service.getAssessmentHistory(studentId);
    }
}
