
package com.career.guidance.service;

import com.career.guidance.entity.Job;
import com.career.guidance.repository.JobRepository;

import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class JobService {

    private final JobRepository jobRepository;

    public JobService(JobRepository jobRepository) {
        this.jobRepository = jobRepository;
    }

    public List<Job> getAllJobs() {
        return jobRepository.findAll();
    }

    public Job getJobById(Integer jobId) {
        return jobRepository.findById(jobId)
                .orElseThrow(() -> new RuntimeException("Job not found!"));
    }

    public Job addJob(Job job) {
        return jobRepository.save(job);
    }

    public Job updateJob(Integer jobId, Job updatedJob) {

        Job existingJob = getJobById(jobId);

        existingJob.setJobTitle(updatedJob.getJobTitle());
        existingJob.setCompanyName(updatedJob.getCompanyName());
        existingJob.setLocation(updatedJob.getLocation());
        existingJob.setJobDescription(updatedJob.getJobDescription());
        existingJob.setSalary(updatedJob.getSalary());
        existingJob.setExperienceRequired(updatedJob.getExperienceRequired());
        existingJob.setJobType(updatedJob.getJobType());

        return jobRepository.save(existingJob);
    }

    public void deleteJob(Integer jobId) {

        Job existingJob = getJobById(jobId);

        jobRepository.delete(existingJob);
    }
}
