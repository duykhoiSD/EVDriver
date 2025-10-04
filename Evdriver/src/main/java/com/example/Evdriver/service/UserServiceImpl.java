package com.example.Evdriver.service;

import com.example.Evdriver.entity.User;
import com.example.Evdriver.repository.UserRepository;
import com.example.Evdriver.security.JwtUtils;
import lombok.RequiredArgsConstructor;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class UserServiceImpl implements UserService {
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private MailService mailService;
   private  final JwtUtils jwtUtils;

    @Override
    public User register(User user) {
        if(userRepository.existsByEmail(user.getEmail())) {
            throw new RuntimeException("Email đã được sử dụng");
        }
        user.setPassword(passwordEncoder.encode(user.getPassword()));
        user.setStatus("INACTIVE");
        // tao ma xac nhan
        String otp = String.valueOf((int)(Math.random()*90000)+10000);
        user.setVerificationCode(otp);
        User saved = userRepository.save(user);
        // gui mail xac nhan
        mailService.sendVerificationEmail(user.getEmail(), otp);
        return saved;
    }

    @Override
    public boolean verifyEmail(String email, String code) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Email không tồn tại"));
        if(user.getVerificationCode().equals(code)) {
            user.setStatus("ACTIVE");
            user.setVerificationCode(null);
            userRepository.save(user);
            return true;
        }
        return false;
    }

    @Override
    public String login(String email, String password) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        if (!"active".equals(user.getStatus())) {
            throw new RuntimeException("Account not active. Please verify email first.");
        }

        if (passwordEncoder.matches(password, user.getPassword())) {
            return jwtUtils.generateToken(user.getEmail(), user.getRole());
        }
        throw new RuntimeException("Invalid credentials");
    }
}
