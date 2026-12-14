
package com.career.guidance.controller;

import com.career.guidance.entity.Resume;
import com.career.guidance.service.ResumeService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/resumes")
@CrossOrigin(origins = "http://localhost:5173")
public class ResumeController {

    private final ResumeService resumeService;

    public ResumeController(ResumeService resumeService) {
        this.resumeService = resumeService;
    }

    @GetMapping
    public List<Resume> getAllResumes() {
        return resumeService.getAllResumes();
    }

    @GetMapping("/student/{studentId}")
    public List<Resume> getResumesByStudentId(
            @PathVariable Integer studentId) {
        return resumeService.getResumesByStudentId(studentId);
    }
}
