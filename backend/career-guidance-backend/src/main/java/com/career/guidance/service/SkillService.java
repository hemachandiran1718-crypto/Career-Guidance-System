
package com.career.guidance.service;

import com.career.guidance.entity.Skill;
import com.career.guidance.repository.SkillRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class SkillService {

    private final SkillRepository skillRepository;

    public SkillService(SkillRepository skillRepository) {
        this.skillRepository = skillRepository;
    }

    public List<Skill> getStudentSkills(Integer studentId) {
        return skillRepository.findSkillsByStudentId(studentId);
    }
    public List<Skill> getJobRequiredSkills(Integer jobId) {
    return skillRepository.findSkillsByJobId(jobId);
}
}
