package com.career.guidance.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class HomeController {

    @GetMapping("/")
    public String home() {
        return "Welcome to AI-Powered Career Guidance System!";
    }

    @GetMapping("/health")
    public String health() {
        return "Career Guidance Backend is Running Successfully!";
    }
}