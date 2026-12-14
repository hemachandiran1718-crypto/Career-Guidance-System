
package com.career.guidance.service;

import com.career.guidance.repository.StudentSkillRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;

@Service
public class StudentSkillService {

    private final StudentSkillRepository studentSkillRepository;

    public StudentSkillService(
            StudentSkillRepository studentSkillRepository) {
        this.studentSkillRepository = studentSkillRepository;
    }

    public List<Map<String, Object>> getStudentSkills(Integer studentId) {
        return studentSkillRepository.findSkillsByStudentId(studentId);
    }
}
