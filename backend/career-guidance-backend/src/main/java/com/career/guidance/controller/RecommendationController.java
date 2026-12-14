
package com.career.guidance.controller;

import com.career.guidance.dto.RecommendationResponse;
import com.career.guidance.service.RecommendationService;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/recommendations")
@CrossOrigin(origins = "http://localhost:5173")
public class RecommendationController {

    private final RecommendationService recommendationService;

    public RecommendationController(RecommendationService recommendationService) {
        this.recommendationService = recommendationService;
    }

    @GetMapping("/{studentId}")
    public RecommendationResponse getRecommendations(
            @PathVariable Integer studentId) {

        return recommendationService.getRecommendations(studentId);
    }
}
