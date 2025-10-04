package com.example.Evdriver.service;

import com.example.Evdriver.entity.User;

public interface UserService {
    User register(User user);
    boolean verifyEmail(String email, String code);
    String login(String email, String password);
}
