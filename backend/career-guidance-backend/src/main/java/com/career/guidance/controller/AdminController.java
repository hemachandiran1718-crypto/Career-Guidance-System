
package com.career.guidance.controller;

import com.career.guidance.dto.AdminLoginRequest;
import com.career.guidance.dto.AdminDashboardResponse;
import com.career.guidance.entity.Admin;
import com.career.guidance.service.AdminService;

import org.springframework.web.bind.annotation.*;
import java.util.Map;

@RestController
@RequestMapping("/api/admin")
public class AdminController {

    private final AdminService adminService;

    public AdminController(AdminService adminService) {
        this.adminService = adminService;
    }

    @PostMapping("/register")
    public Map<String, Object> registerAdmin(@RequestBody Admin admin) {

        Admin savedAdmin = adminService.registerAdmin(admin);

        return Map.of(
                "message", "Admin registered successfully",
                "adminId", savedAdmin.getAdminId(),
                "fullName", savedAdmin.getFullName(),
                "email", savedAdmin.getEmail()
        );
    }

    @PostMapping("/login")
    public Map<String, Object> loginAdmin(
            @RequestBody AdminLoginRequest request) {

        Admin admin = adminService.loginAdmin(
                request.getEmail(),
                request.getPassword()
        );

        return Map.of(
                "message", "Admin login successful",
                "adminId", admin.getAdminId(),
                "fullName", admin.getFullName(),
                "email", admin.getEmail()
        );
    }

    @GetMapping("/dashboard")
    public AdminDashboardResponse getDashboard() {

        return adminService.getDashboardStatistics();
    }
}
