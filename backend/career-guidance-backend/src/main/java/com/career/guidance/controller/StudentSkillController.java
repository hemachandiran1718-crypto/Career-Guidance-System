
package com.career.guidance.controller;

import com.career.guidance.service.StudentSkillService;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/student-skills")
@CrossOrigin(origins = "http://localhost:5173")
public class StudentSkillController {

    private final StudentSkillService studentSkillService;

    public StudentSkillController(
            StudentSkillService studentSkillService) {
        this.studentSkillService = studentSkillService;
    }

    @GetMapping("/{studentId}")
    public List<Map<String, Object>> getStudentSkills(
            @PathVariable Integer studentId) {

        return studentSkillService.getStudentSkills(studentId);
    }
}
