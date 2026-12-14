
package com.career.guidance.service;

import com.career.guidance.entity.Application;
import com.career.guidance.repository.ApplicationRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class ApplicationService {

    private final ApplicationRepository applicationRepository;

    public ApplicationService(ApplicationRepository applicationRepository) {
        this.applicationRepository = applicationRepository;
    }

    public Application applyForJob(Integer studentId, Integer jobId) {

        if (applicationRepository.findByStudentIdAndJobId(
                studentId, jobId).isPresent()) {
            throw new RuntimeException("You have already applied for this job");
        }

        Application application = new Application();

        application.setStudentId(studentId);
        application.setJobId(jobId);
        application.setApplicationStatus("Applied");
        application.setAppliedAt(LocalDateTime.now());

        return applicationRepository.save(application);
    }

    public List<Application> getStudentApplications(Integer studentId) {
        return applicationRepository.findByStudentId(studentId);
    }
    public List<Application> getAllApplications() {
    return applicationRepository.findAll();
}

    public Application updateApplicationStatus(
            Integer applicationId, String status) {

        Application application = applicationRepository.findById(applicationId)
                .orElseThrow(() -> new RuntimeException("Application not found"));

        application.setApplicationStatus(status);

        return applicationRepository.save(application);
    }
}
