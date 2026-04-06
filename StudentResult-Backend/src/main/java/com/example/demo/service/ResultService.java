package com.example.demo.service;

import com.example.demo.model.Result;
import com.example.demo.repository.ResultRepository;
import org.springframework.stereotype.Service;

import java.util.List;

/**
 * Business logic for Result (marks) CRUD operations.
 */
@Service
public class ResultService {

    private final ResultRepository resultRepository;

    public ResultService(ResultRepository resultRepository) {
        this.resultRepository = resultRepository;
    }

    /** Add a new result */
    public Result addResult(Result result) {
        return resultRepository.save(result);
    }

    /** Update an existing result by ID */
    public Result updateResult(Long id, Result updated) {
        Result existing = resultRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Result not found with ID: " + id));

        existing.setSubject(updated.getSubject());
        existing.setScore(updated.getScore());
        existing.setMaxScore(updated.getMaxScore());
        existing.setRemarks(updated.getRemarks());
        // percentage and grade are recomputed automatically via @PreUpdate
        return resultRepository.save(existing);
    }

    /** Get all results for a specific student */
    public List<Result> getResultsByUser(Long userId) {
        return resultRepository.findByUserId(userId);
    }

    /** Get all results (admin view) */
    public List<Result> getAllResults() {
        return resultRepository.findAll();
    }

    /** Delete a result by ID */
    public void deleteResult(Long id) {
        if (!resultRepository.existsById(id)) {
            throw new RuntimeException("Result not found with ID: " + id);
        }
        resultRepository.deleteById(id);
    }
}
