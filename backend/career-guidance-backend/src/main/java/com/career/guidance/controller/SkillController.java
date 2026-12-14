
package com.career.guidance.controller;

import com.career.guidance.entity.Skill;
import com.career.guidance.service.SkillService;
import com.career.guidance.service.StudentSkillService;

import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/students")
@CrossOrigin(origins = "http://localhost:5173")
public class SkillController {

    private final SkillService skillService;
    private final StudentSkillService studentSkillService;

    public SkillController(
            SkillService skillService,
            StudentSkillService studentSkillService) {
        this.skillService = skillService;
        this.studentSkillService = studentSkillService;
    }

    @GetMapping("/{studentId}/skills")
    public List<Map<String, Object>> getStudentSkills(
            @PathVariable Integer studentId) {

        return studentSkillService.getStudentSkills(studentId);
    }

    @GetMapping("/jobs/{jobId}/required-skills")
    public List<Skill> getJobRequiredSkills(
            @PathVariable Integer jobId) {

        return skillService.getJobRequiredSkills(jobId);
    }
}
