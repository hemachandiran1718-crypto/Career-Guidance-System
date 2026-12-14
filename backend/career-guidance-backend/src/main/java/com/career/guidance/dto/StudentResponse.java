
package com.career.guidance.dto;

import java.time.LocalDateTime;

import com.career.guidance.entity.Student;

public class StudentResponse {

    private Integer studentId;
    private String fullName;
    private String email;
    private String education;
    private Integer graduationYear;
    private LocalDateTime createdAt;

    public StudentResponse(Student student) {
        this.studentId = student.getStudentId();
        this.fullName = student.getFullName();
        this.email = student.getEmail();
        this.education = student.getEducation();
        this.graduationYear = student.getGraduationYear();
        this.createdAt = student.getCreatedAt();
    }

    public Integer getStudentId() {
        return studentId;
    }

    public String getFullName() {
        return fullName;
    }

    public String getEmail() {
        return email;
    }

    public String getEducation() {
        return education;
    }

    public Integer getGraduationYear() {
        return graduationYear;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }
}
