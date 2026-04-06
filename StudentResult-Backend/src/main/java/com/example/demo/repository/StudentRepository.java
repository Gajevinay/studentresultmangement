package com.example.demo.repository;

import com.example.demo.model.Student;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

/**
 * JPA repository for Student entity.
 */
@Repository
public interface StudentRepository extends JpaRepository<Student, Long> {

    /** Find student by their unique roll number */
    Optional<Student> findByRollNumber(String rollNumber);

    /** Find student by their linked user account */
    Optional<Student> findByUserId(Long userId);

    /** Search students by name (case-insensitive, partial match) */
    List<Student> findByNameContainingIgnoreCase(String name);

    /** Check if roll number is taken */
    boolean existsByRollNumber(String rollNumber);

    /** Check if email is taken */
    boolean existsByEmail(String email);
}
