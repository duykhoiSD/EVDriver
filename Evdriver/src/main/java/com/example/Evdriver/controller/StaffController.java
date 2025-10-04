package com.example.Evdriver.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/staff")
public class StaffController {
    @GetMapping("/tasks")
      public ResponseEntity<?> getTasks() {
          return ResponseEntity.ok("Welcome Staff! You have STAFF privileges.");
      }
}
