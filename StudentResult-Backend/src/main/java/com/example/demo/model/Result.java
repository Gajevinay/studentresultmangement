package com.example.demo.model;

import jakarta.persistence.*;

/**
 * Result entity — stores subject-wise marks per student.
 * Grade and percentage are automatically computed and stored.
 */
@Entity
@Table(name = "results")
public class Result {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private Long userId;

    @Column(nullable = false)
    private String subject;

    @Column(nullable = false)
    private Double score;

    @Column(nullable = false)
    private Double maxScore;

    private String remarks;

    /** Auto-computed percentage (0–100) */
    private Double percentage;

    /** Auto-computed grade: A+, A, B, C, D, F */
    private String grade;

    public Result() {}

    @PrePersist
    @PreUpdate
    private void computeGrade() {
        if (score != null && maxScore != null && maxScore > 0) {
            this.percentage = Math.round((score / maxScore) * 10000.0) / 100.0;
            if (this.percentage >= 90) this.grade = "A+";
            else if (this.percentage >= 80) this.grade = "A";
            else if (this.percentage >= 70) this.grade = "B";
            else if (this.percentage >= 60) this.grade = "C";
            else if (this.percentage >= 50) this.grade = "D";
            else this.grade = "F";
        }
    }

    // Getters & Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public Long getUserId() { return userId; }
    public void setUserId(Long userId) { this.userId = userId; }

    public String getSubject() { return subject; }
    public void setSubject(String subject) { this.subject = subject; }

    public Double getScore() { return score; }
    public void setScore(Double score) { this.score = score; }

    public Double getMaxScore() { return maxScore; }
    public void setMaxScore(Double maxScore) { this.maxScore = maxScore; }

    public String getRemarks() { return remarks; }
    public void setRemarks(String remarks) { this.remarks = remarks; }

    public Double getPercentage() { return percentage; }
    public void setPercentage(Double percentage) { this.percentage = percentage; }

    public String getGrade() { return grade; }
    public void setGrade(String grade) { this.grade = grade; }
}
