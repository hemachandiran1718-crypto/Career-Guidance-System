
package com.career.guidance.service;

import com.career.guidance.entity.Admin;
import com.career.guidance.dto.AdminDashboardResponse;
import com.career.guidance.repository.AdminRepository;
import com.career.guidance.repository.StudentRepository;
import com.career.guidance.repository.JobRepository;
import com.career.guidance.repository.ApplicationRepository;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;

@Service
public class AdminService {

    private final AdminRepository adminRepository;
    private final PasswordEncoder passwordEncoder;
    private final StudentRepository studentRepository;
    private final JobRepository jobRepository;
    private final ApplicationRepository applicationRepository;

    public AdminService(
            AdminRepository adminRepository,
            PasswordEncoder passwordEncoder,
            StudentRepository studentRepository,
            JobRepository jobRepository,
            ApplicationRepository applicationRepository) {

        this.adminRepository = adminRepository;
        this.passwordEncoder = passwordEncoder;
        this.studentRepository = studentRepository;
        this.jobRepository = jobRepository;
        this.applicationRepository = applicationRepository;
    }

    public Admin registerAdmin(Admin admin) {

        if (adminRepository.existsByEmail(admin.getEmail())) {
            throw new RuntimeException("Admin email already exists");
        }

        admin.setPassword(
                passwordEncoder.encode(admin.getPassword()));

        admin.setCreatedAt(LocalDateTime.now());

        return adminRepository.save(admin);
    }

    public Admin loginAdmin(String email, String password) {

        Admin admin = adminRepository.findByEmail(email)
                .orElseThrow(() ->
                        new RuntimeException("Admin not found"));

        if (!passwordEncoder.matches(
                password, admin.getPassword())) {
            throw new RuntimeException("Invalid password");
        }

        return admin;
    }

    public AdminDashboardResponse getDashboardStatistics() {

        long totalStudents = studentRepository.count();
        long totalJobs = jobRepository.count();
        long totalApplications = applicationRepository.count();
        long totalAdmins = adminRepository.count();

        return new AdminDashboardResponse(
                totalStudents,
                totalJobs,
                totalApplications,
                totalAdmins
        );
    }
}
