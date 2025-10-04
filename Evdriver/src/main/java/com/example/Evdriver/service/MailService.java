package com.example.Evdriver.service;

import lombok.RequiredArgsConstructor;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class MailService {

    private final JavaMailSender mailSender;

    public void sendVerificationEmail(String toEmail, String code) {
        SimpleMailMessage message = new SimpleMailMessage();
        message.setTo(toEmail);
        message.setSubject("Xác nhận đăng ký EVDriver");
        message.setText("Xin chào,\n\nMã xác nhận tài khoản EVDriver của bạn là: " + code
                + "\n\nCảm ơn bạn đã đăng ký!");
        mailSender.send(message);
    }
}
