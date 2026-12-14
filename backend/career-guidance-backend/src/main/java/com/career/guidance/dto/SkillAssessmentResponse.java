
package com.career.guidance.dto;

public record SkillAssessmentResponse(
        Integer studentId,
        Integer skillId,
        String skillName,
        Integer totalQuestions,
        Integer correctAnswers,
        Double score,
        String proficiencyLevel,
        String message
) {
}
