
package com.career.guidance.service;

import com.career.guidance.entity.Student;
import com.career.guidance.repository.StudentRepository;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class AuthService {

    private final StudentRepository studentRepository;
    private final PasswordEncoder passwordEncoder;

    public AuthService(
            StudentRepository studentRepository,
            PasswordEncoder passwordEncoder) {
        this.studentRepository = studentRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Transactional
    public Student register(Student student) {

        if (student.getEmail() == null ||
            student.getPassword() == null ||
            student.getFullName() == null ||
            student.getEmail().isBlank() ||
            student.getPassword().isEmpty() ||
            student.getFullName().isBlank()) {

            throw new RuntimeException("Please fill all required fields");
        }

        String email = student.getEmail().trim().toLowerCase();

        if (studentRepository.findByEmail(email).isPresent()) {
            throw new RuntimeException("Email already registered");
        }

        student.setEmail(email);
        student.setPassword(
                passwordEncoder.encode(student.getPassword())
        );

        return studentRepository.save(student);
    }

    public Student login(String email, String password) {

        if (email == null || password == null ||
            email.isBlank() || password.isEmpty()) {
            throw new RuntimeException("Email and password are required");
        }

        String normalizedEmail = email.trim().toLowerCase();

        Student student = studentRepository.findByEmail(normalizedEmail)
                .orElseThrow(() ->
                        new RuntimeException("Invalid email or password"));

        if (!passwordEncoder.matches(password, student.getPassword())) {
            throw new RuntimeException("Invalid email or password");
        }

        return student;
    }
}
