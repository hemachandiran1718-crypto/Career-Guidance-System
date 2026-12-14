
package com.career.guidance.controller;

import com.career.guidance.entity.Job;
import com.career.guidance.service.JobService;

import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/jobs")
public class JobController {

    private final JobService jobService;

    public JobController(JobService jobService) {
        this.jobService = jobService;
    }

    @GetMapping
    public List<Job> getAllJobs() {
        return jobService.getAllJobs();
    }

    @GetMapping("/{jobId}")
    public Job getJobById(@PathVariable Integer jobId) {
        return jobService.getJobById(jobId);
    }

    @PostMapping
    public Job addJob(@RequestBody Job job) {
        return jobService.addJob(job);
    }

    @PutMapping("/{jobId}")
    public Job updateJob(
            @PathVariable Integer jobId,
            @RequestBody Job job) {
        return jobService.updateJob(jobId, job);
    }

    @DeleteMapping("/{jobId}")
    public String deleteJob(@PathVariable Integer jobId) {
        jobService.deleteJob(jobId);
        return "Job deleted successfully";
    }
}
