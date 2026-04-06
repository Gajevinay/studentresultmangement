package com.example.demo.model;

import jakarta.persistence.*;

/**
 * Student entity — stores profile info separate from auth (User).
 * Each student links to a User account via userId.
 */
@Entity
@Table(name = "students")
public class Student {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    /** Unique roll number for search/identification */
    @Column(unique = true, nullable = false)
    private String rollNumber;

    @Column(nullable = false)
    private String name;

    @Column(unique = true, nullable = false)
    private String email;

    /** Links to the User account (auth) — nullable for admin-created students */
    private Long userId;

    private String className; // e.g. "10th Grade"

    public Student() {}

    public Student(String rollNumber, String name, String email, Long userId, String className) {
        this.rollNumber = rollNumber;
        this.name = name;
        this.email = email;
        this.userId = userId;
        this.className = className;
    }

    // Getters & Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getRollNumber() { return rollNumber; }
    public void setRollNumber(String rollNumber) { this.rollNumber = rollNumber; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }

    public Long getUserId() { return userId; }
    public void setUserId(Long userId) { this.userId = userId; }

    public String getClassName() { return className; }
    public void setClassName(String className) { this.className = className; }
}
