package com.example.Evdriver.entity;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;
import java.util.Date;
@Entity
@Table(name = "Users")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder

public class User {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer user_id;

    @Column(nullable = false, length = 100)
    private String full_name;


    @Column(nullable = false,unique = true, length = 100)
    private String email;

    @Column(nullable = false,unique = true, length = 15)
    private String phone;

    @Column(nullable = false, length = 255 )
    private String password;

    @Column(nullable = false, length = 20)
    private String role;

    @Column(nullable = false,unique = true, length = 20)
    private String cccd;


    private LocalDateTime cccd_issue_date;

    @Column(length = 20)
    private String cccd_issue_place;

    @Column(nullable = false,length = 20)

    private String status = "inactive";

    private String verificationCode;

    private LocalDateTime created_at=LocalDateTime.now();

    private LocalDateTime updated_at=LocalDateTime.now();

}
