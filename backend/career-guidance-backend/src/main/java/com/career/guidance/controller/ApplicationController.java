
package com.career.guidance.controller;

import com.career.guidance.entity.Application;
import com.career.guidance.service.ApplicationService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/applications")
@CrossOrigin(origins = "http://localhost:5173")
public class ApplicationController {

    private final ApplicationService applicationService;

    public ApplicationController(ApplicationService applicationService) {
        this.applicationService = applicationService;
    }

    @PostMapping("/apply/{studentId}/{jobId}")
    public Application applyForJob(
            @PathVariable Integer studentId,
            @PathVariable Integer jobId) {

        return applicationService.applyForJob(studentId, jobId);
    }

    @GetMapping("/student/{studentId}")
    public List<Application> getStudentApplications(
            @PathVariable Integer studentId) {

        return applicationService.getStudentApplications(studentId);
    }
    @GetMapping
public List<Application> getAllApplications() {
    return applicationService.getAllApplications();
}

    @PutMapping("/{applicationId}/status")
    public Application updateApplicationStatus(
            @PathVariable Integer applicationId,
            @RequestParam String status) {

        return applicationService.updateApplicationStatus(
                applicationId, status);
    }
}
