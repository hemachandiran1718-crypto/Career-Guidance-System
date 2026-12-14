package com.career.guidance.service;

import com.career.guidance.dto.SkillGapResponse;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;
import java.util.List;

@Service
public class SkillGapService {

    private final RestClient restClient;

    public SkillGapService() {
        this.restClient = RestClient.create();
    }

    public SkillGapResponse getSkillGap(Integer studentId, Integer jobId) {

        List<String> missingSkills = restClient.get()
                .uri("http://localhost:5000/skill-gap/{studentId}/{jobId}",
                        studentId, jobId)
                .retrieve()
                .body(List.class);

        SkillGapResponse response = new SkillGapResponse();

        response.setStudent_id(studentId);
        response.setJob_id(jobId);
        response.setMissing_skills(missingSkills);
        response.setTotal_missing_skills(missingSkills.size());

        return response;
    }
}