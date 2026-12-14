
package com.career.guidance.controller;

import com.career.guidance.dto.SkillGapResponse;
import com.career.guidance.service.SkillGapService;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.bind.annotation.CrossOrigin;

@RestController
@RequestMapping("/api/skill-gaps")
@CrossOrigin(origins = "http://localhost:5173")
public class SkillGapController {

    private final SkillGapService skillGapService;

    public SkillGapController(SkillGapService skillGapService) {
        this.skillGapService = skillGapService;
    }

    @GetMapping("/{studentId}/{jobId}")
    public SkillGapResponse getSkillGap(
            @PathVariable Integer studentId,
            @PathVariable Integer jobId) {

        return skillGapService.getSkillGap(studentId, jobId);
    }
}
