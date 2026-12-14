
package com.career.guidance.controller;

import com.career.guidance.entity.Student;
import com.career.guidance.service.AuthService;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody Student student) {
        try {
            Student savedStudent = authService.register(student);

            return ResponseEntity.status(HttpStatus.CREATED).body(
                    Map.of(
                            "message", "Registration successful",
                            "studentId", savedStudent.getStudentId(),
                            "fullName", savedStudent.getFullName(),
                            "email", savedStudent.getEmail()
                    )
            );

        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(
                    Map.of("message", e.getMessage())
            );
        }
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest request) {
        try {
            Student student = authService.login(
                    request.email(),
                    request.password()
            );

            return ResponseEntity.ok(
                    Map.of(
                            "message", "Login successful",
                            "studentId", student.getStudentId(),
                            "fullName", student.getFullName(),
                            "email", student.getEmail()
                    )
            );

        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(
                    Map.of("message", e.getMessage())
            );
        }
    }

    public record LoginRequest(String email, String password) {
    }
}
