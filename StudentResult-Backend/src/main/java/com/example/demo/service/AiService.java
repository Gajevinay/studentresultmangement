package com.example.demo.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import com.example.demo.model.Result;
import java.util.*;

@Service
public class AiService {

    @Value("${ai.api.key:mock_key}")
    private String apiKey;

    private final RestTemplate restTemplate = new RestTemplate();

    public String generateInsights(List<Result> results) {
        // If no API key configured, return a mock response
        if (apiKey == null || apiKey.equals("mock_key") || apiKey.isBlank()) {
            return buildMockInsight(results);
        }

        // Build prompt for Gemini AI
        StringBuilder prompt = new StringBuilder("You are an academic performance advisor. ");
        prompt.append("Analyze these student results and provide a JSON response with keys: ");
        prompt.append("'summary' (string), 'strengths' (array of strings), 'improvements' (array of strings). ");
        prompt.append("Results data: ");
        for (Result r : results) {
            double pct = (r.getScore() / r.getMaxScore()) * 100;
            prompt.append(String.format("%s: %.1f/%.1f (%.1f%%); ", r.getSubject(), r.getScore(), r.getMaxScore(), pct));
        }

        // Gemini API call
        String url = "https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=" + apiKey;
        Map<String, Object> requestBody = new HashMap<>();
        Map<String, Object> content = new HashMap<>();
        Map<String, Object> part = new HashMap<>();
        part.put("text", prompt.toString());
        content.put("parts", List.of(part));
        requestBody.put("contents", List.of(content));

        try {
            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_JSON);
            HttpEntity<Map<String, Object>> entity = new HttpEntity<>(requestBody, headers);
            ResponseEntity<String> response = restTemplate.postForEntity(url, entity, String.class);
            return response.getBody();
        } catch (Exception e) {
            // Fallback to mock on error
            return buildMockInsight(results);
        }
    }

    private String buildMockInsight(List<Result> results) {
        if (results == null || results.isEmpty()) {
            return "{\"summary\":\"No results found to analyze.\",\"strengths\":[],\"improvements\":[\"Add your academic results to get personalized insights.\"]}";
        }

        String topSubject = results.stream()
            .max(Comparator.comparingDouble(r -> r.getScore() / r.getMaxScore()))
            .map(Result::getSubject)
            .orElse("N/A");

        double avgScore = results.stream()
            .mapToDouble(r -> (r.getScore() / r.getMaxScore()) * 100)
            .average().orElse(0);

        String weakSubject = results.stream()
            .min(Comparator.comparingDouble(r -> r.getScore() / r.getMaxScore()))
            .map(Result::getSubject)
            .orElse("N/A");

        return String.format(
            "{\"summary\":\"Your overall average is %.1f%%. You are excelling in %s. Keep up the great work across all subjects.\",\"strengths\":[\"Strong performance in %s\",\"Consistent effort across subjects\",\"Average above 70%%\"],\"improvements\":[\"Dedicate more time to %s\",\"Practice past papers regularly\",\"Seek help for weaker topics early\"]}",
            avgScore, topSubject, topSubject, weakSubject
        );
    }
}
