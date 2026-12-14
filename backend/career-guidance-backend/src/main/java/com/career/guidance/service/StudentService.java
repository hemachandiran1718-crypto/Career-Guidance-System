
package com.career.guidance.service;

import com.career.guidance.entity.Student;
import com.career.guidance.repository.StudentRepository;
import com.career.guidance.dto.LoginRequest;

import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class StudentService {

    private final StudentRepository studentRepository;
    private final PasswordEncoder passwordEncoder;

    public StudentService(StudentRepository studentRepository,
                          PasswordEncoder passwordEncoder) {
        this.studentRepository = studentRepository;
        this.passwordEncoder = passwordEncoder;
    }

    public Student registerStudent(Student student) {

        if (studentRepository.findByEmail(student.getEmail()).isPresent()) {
            throw new RuntimeException("Email already registered!");
        }

        student.setPassword(passwordEncoder.encode(student.getPassword()));

        return studentRepository.save(student);
    }

    public List<Student> getAllStudents() {
        return studentRepository.findAll();
    }

    public Student getStudentById(Integer studentId) {

        return studentRepository.findById(studentId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Student not found!"
                ));
    }

    public Student updateStudent(Integer studentId, Student updatedStudent) {

        Student existingStudent = getStudentById(studentId);

        existingStudent.setFullName(updatedStudent.getFullName());
        existingStudent.setEmail(updatedStudent.getEmail());
        existingStudent.setEducation(updatedStudent.getEducation());
        existingStudent.setGraduationYear(updatedStudent.getGraduationYear());

        return studentRepository.save(existingStudent);
    }

    public Student loginStudent(LoginRequest loginRequest) {

        Student student = studentRepository
                .findByEmail(loginRequest.getEmail())
                .orElseThrow(() -> new RuntimeException("Invalid email or password"));

        if (!passwordEncoder.matches(
                loginRequest.getPassword(),
                student.getPassword())) {
            throw new RuntimeException("Invalid email or password");
        }

        return student;
    }

    public String deleteStudent(Integer studentId) {

        Student student = getStudentById(studentId);

        studentRepository.delete(student);

        return "Student deleted successfully!";
    }
   
}
