
package com.career.guidance.service;

import com.career.guidance.dto.LearningRoadmapResponse;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;

@Service
public class LearningRoadmapService {

    private final RestClient restClient;

    public LearningRoadmapService() {
        this.restClient = RestClient.create();
    }

    public LearningRoadmapResponse getLearningRoadmap(
            Integer studentId, Integer jobId) {

        return restClient.get()
                .uri("http://localhost:5000/roadmap/{studentId}/{jobId}",
                        studentId, jobId)
                .retrieve()
                .body(LearningRoadmapResponse.class);
    }
}
