
package com.career.guidance.service;

import com.career.guidance.entity.Resume;
import com.career.guidance.repository.ResumeRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ResumeService {

    private final ResumeRepository resumeRepository;

    public ResumeService(ResumeRepository resumeRepository) {
        this.resumeRepository = resumeRepository;
    }

    public List<Resume> getAllResumes() {
        return resumeRepository.findAll();
    }

    public List<Resume> getResumesByStudentId(Integer studentId) {
        return resumeRepository.findByStudentId(studentId);
    }
}
