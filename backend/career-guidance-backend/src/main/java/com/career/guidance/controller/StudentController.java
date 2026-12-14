
package com.career.guidance.controller;

import com.career.guidance.entity.Student;
import com.career.guidance.service.StudentService;
import com.career.guidance.dto.LoginRequest;
import com.career.guidance.dto.StudentResponse;

import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/students")
@CrossOrigin(origins = "http://localhost:5173")
public class StudentController {

    private final StudentService studentService;

    public StudentController(StudentService studentService) {
        this.studentService = studentService;
    }

    @PostMapping("/register")
    public Student registerStudent(@RequestBody Student student) {
        return studentService.registerStudent(student);
    }

    @PostMapping("/login")
    public Student loginStudent(@RequestBody LoginRequest loginRequest) {
        return studentService.loginStudent(loginRequest);
    }

    @GetMapping
    public List<StudentResponse> getAllStudents() {
        return studentService.getAllStudents()
                .stream()
                .map(StudentResponse::new)
                .toList();
    }

    @GetMapping("/{studentId}")
    public Student getStudentById(@PathVariable Integer studentId) {
        return studentService.getStudentById(studentId);
    }

    @DeleteMapping("/{studentId}")
    public String deleteStudent(@PathVariable Integer studentId) {
        return studentService.deleteStudent(studentId);
    }

    @PutMapping("/{studentId}")
    public Student updateStudent(
            @PathVariable Integer studentId,
            @RequestBody Student updatedStudent) {

        return studentService.updateStudent(studentId, updatedStudent);
    }
   
}
