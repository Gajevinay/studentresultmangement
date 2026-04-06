package com.example.demo.controller;

import com.example.demo.model.Result;
import com.example.demo.service.AiService;
import com.example.demo.service.ResultService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/ai")
@CrossOrigin(origins = "*")
public class AiController {

    private final AiService aiService;
    private final ResultService resultService;

    public AiController(AiService aiService, ResultService resultService) {
        this.aiService = aiService;
        this.resultService = resultService;
    }

    @GetMapping("/insights/{userId}")
    public ResponseEntity<?> getInsights(@PathVariable Long userId) {
        List<Result> results = resultService.getResultsByUser(userId);
        String insight = aiService.generateInsights(results);
        return ResponseEntity.ok(Map.of("insights", insight));
    }
}
