package com.codereview.controller;

import com.codereview.dto.CodeSnippetRequest;
import com.codereview.model.CodeSnippet;
import com.codereview.model.ReviewResult;
import com.codereview.service.CodeSnippetService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/snippets")
public class CodeSnippetController {

    @Autowired
    private CodeSnippetService snippetService;

    @PostMapping
    public ResponseEntity<?> createSnippet(@Valid @RequestBody CodeSnippetRequest request) {
        try {
            CodeSnippet snippet = snippetService.createSnippet(request);
            return ResponseEntity.ok(snippet);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(createErrorMap(e.getMessage()));
        }
    }

    @GetMapping
    public ResponseEntity<?> getUserSnippets(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(defaultValue = "createdAt") String sortBy,
            @RequestParam(defaultValue = "DESC") String direction
    ) {
        try {
            Sort.Direction sortDirection = Sort.Direction.fromString(direction);
            Pageable pageable = PageRequest.of(page, size, Sort.by(sortDirection, sortBy));
            Page<CodeSnippet> snippets = snippetService.getUserSnippets(pageable);
            return ResponseEntity.ok(snippets);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(createErrorMap(e.getMessage()));
        }
    }

    @GetMapping("/all")
    public ResponseEntity<?> getAllUserSnippets() {
        try {
            List<CodeSnippet> snippets = snippetService.getAllUserSnippets();
            return ResponseEntity.ok(snippets);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(createErrorMap(e.getMessage()));
        }
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> getSnippet(@PathVariable Long id) {
        try {
            CodeSnippet snippet = snippetService.getSnippet(id);
            return ResponseEntity.ok(snippet);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(createErrorMap(e.getMessage()));
        }
    }

    @PostMapping("/{id}/review")
    public ResponseEntity<?> reviewSnippet(@PathVariable Long id) {
        try {
            ReviewResult result = snippetService.reviewSnippet(id);
            return ResponseEntity.ok(result);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(createErrorMap(e.getMessage()));
        }
    }

    @GetMapping("/{id}/review")
    public ResponseEntity<?> getReviewResult(@PathVariable Long id) {
        try {
            ReviewResult result = snippetService.getReviewResult(id);
            return ResponseEntity.ok(result);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(createErrorMap(e.getMessage()));
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteSnippet(@PathVariable Long id) {
        try {
            snippetService.deleteSnippet(id);
            Map<String, String> response = new HashMap<>();
            response.put("message", "Code snippet deleted successfully");
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(createErrorMap(e.getMessage()));
        }
    }

    private Map<String, String> createErrorMap(String message) {
        Map<String, String> error = new HashMap<>();
        error.put("error", message);
        return error;
    }
}
