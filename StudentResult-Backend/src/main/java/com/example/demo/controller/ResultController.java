package com.example.demo.controller;

import com.example.demo.model.Result;
import com.example.demo.service.ResultService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

/**
 * REST controller for student Result (marks) operations.
 */
@RestController
@RequestMapping("/api/results")
@CrossOrigin(origins = "*")
public class ResultController {

    private final ResultService resultService;

    public ResultController(ResultService resultService) {
        this.resultService = resultService;
    }

    /** POST /api/results — add a new result entry */
    @PostMapping
    public ResponseEntity<?> addResult(@RequestBody Result result) {
        try {
            Result saved = resultService.addResult(result);
            return ResponseEntity.ok(saved);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    /** PUT /api/results/{id} — update an existing result */
    @PutMapping("/{id}")
    public ResponseEntity<?> updateResult(@PathVariable Long id, @RequestBody Result updated) {
        try {
            Result saved = resultService.updateResult(id, updated);
            return ResponseEntity.ok(saved);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    /** GET /api/results/user/{userId} — get all results for a student */
    @GetMapping("/user/{userId}")
    public ResponseEntity<List<Result>> getByUser(@PathVariable Long userId) {
        return ResponseEntity.ok(resultService.getResultsByUser(userId));
    }

    /** GET /api/results — get all results (admin) */
    @GetMapping
    public ResponseEntity<List<Result>> getAll() {
        return ResponseEntity.ok(resultService.getAllResults());
    }

    /** DELETE /api/results/{id} — delete a result entry */
    @DeleteMapping("/{id}")
    public ResponseEntity<?> delete(@PathVariable Long id) {
        try {
            resultService.deleteResult(id);
            return ResponseEntity.ok(Map.of("message", "Result deleted successfully"));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }
}
