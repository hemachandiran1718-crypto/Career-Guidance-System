
package com.career.guidance.dto;

import java.util.List;

public record SkillAssessmentQuestion(
        Integer questionId,
        String question,
        List<String> options
) {
}
