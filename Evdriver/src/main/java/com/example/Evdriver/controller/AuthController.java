package com.example.Evdriver.controller;


import com.example.Evdriver.dto.LoginRequest;
import com.example.Evdriver.dto.RegisterRequest;
import com.example.Evdriver.entity.User;
import com.example.Evdriver.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.Map;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private final UserService userService;

    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody RegisterRequest request) {
        User user = User.builder()
                .full_name(request.getFull_name())
                .email(request.getEmail())
                .phone(request.getPhone())
                .password(request.getPassword())
                .cccd(request.getCccd())
                .cccd_issue_place(request.getCccd_issue_place())
                .cccd_issue_date(LocalDateTime.now()) // có thể cho nhập từ request nếu cần
                .role("EV Driver") // mặc định khi đăng ký
                .status("inactive")
                .build();

        userService.register(user);
        return ResponseEntity.ok("User registered. Please check email for verification code.");
    }

    @PostMapping("/verify")
    public ResponseEntity<?> verify(@RequestParam String email, @RequestParam String code) {
        boolean success = userService.verifyEmail(email, code);
        if (success) {
            return ResponseEntity.ok("Account verified. You can now login.");
        }
        return ResponseEntity.badRequest().body("Invalid verification code.");
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest request) {
        String token = userService.login(request.getEmail(), request.getPassword());
        return ResponseEntity.ok(Map.of("token", token));
    }
}

