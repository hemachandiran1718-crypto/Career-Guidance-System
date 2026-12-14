
package com.career.guidance.service;

import com.career.guidance.dto.RecommendationResponse;

import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;

@Service
public class RecommendationService {

    private final RestClient restClient;

    public RecommendationService() {
        this.restClient = RestClient.create();
    }

    public RecommendationResponse getRecommendations(Integer studentId) {

        return restClient.get()
                .uri("http://localhost:5000/recommend/{studentId}", studentId)
                .retrieve()
                .body(RecommendationResponse.class);
    }
}
