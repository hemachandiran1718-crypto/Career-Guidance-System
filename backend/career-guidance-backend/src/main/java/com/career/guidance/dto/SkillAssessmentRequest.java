
package com.career.guidance.dto;

import java.util.List;

public record SkillAssessmentRequest(
        Integer studentId,
        Integer skillId,
        List<Integer> answers
) {
}
