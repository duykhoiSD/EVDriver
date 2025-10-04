package com.example.Evdriver.dto;

import lombok.Data;

@Data
public class RegisterRequest {
    private String full_name;
    private String email;
    private String phone;
    private String password;
    private String role;
    private String cccd;
    private String cccd_issue_place;

}
