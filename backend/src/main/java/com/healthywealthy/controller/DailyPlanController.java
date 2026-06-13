package com.healthywealthy.controller;

import com.healthywealthy.model.DailyPlan;
import com.healthywealthy.security.JwtUtil;
import com.healthywealthy.service.DailyPlanService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/daily-plans")
public class DailyPlanController {

    private final DailyPlanService dailyPlanService;
    private final JwtUtil jwtUtil;

    public DailyPlanController(DailyPlanService dailyPlanService, JwtUtil jwtUtil) {
        this.dailyPlanService = dailyPlanService;
        this.jwtUtil = jwtUtil;
    }

    @GetMapping("/today")
    public ResponseEntity<?> getTodayPlan(@RequestHeader("Authorization") String authHeader) {
        try {
            String token = authHeader.substring(7);
            Long userId = jwtUtil.extractUserId(token);

            Optional<DailyPlan> plan = dailyPlanService.getTodayPlan(userId);
            if (plan.isEmpty()) {
                return ResponseEntity.notFound().build();
            }
            return ResponseEntity.ok(plan.get());
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @PostMapping("/today/exercise/{index}/toggle")
    public ResponseEntity<?> toggleExercise(@RequestHeader("Authorization") String authHeader,
                                            @PathVariable int index) {
        try {
            String token = authHeader.substring(7);
            Long userId = jwtUtil.extractUserId(token);

            DailyPlan updatedPlan = dailyPlanService.toggleExerciseCompletion(userId, index);
            return ResponseEntity.ok(updatedPlan);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @PostMapping("/today/meal/{index}/toggle")
    public ResponseEntity<?> toggleMeal(@RequestHeader("Authorization") String authHeader,
                                        @PathVariable int index) {
        try {
            String token = authHeader.substring(7);
            Long userId = jwtUtil.extractUserId(token);

            DailyPlan updatedPlan = dailyPlanService.toggleMealCompletion(userId, index);
            return ResponseEntity.ok(updatedPlan);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @GetMapping("/weekly-report")
    public ResponseEntity<?> getWeeklyReport(@RequestHeader("Authorization") String authHeader) {
        try {
            String token = authHeader.substring(7);
            Long userId = jwtUtil.extractUserId(token);

            List<DailyPlan> report = dailyPlanService.getWeeklyReport(userId);
            return ResponseEntity.ok(report);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @GetMapping("/all")
    public ResponseEntity<?> getAllPlans(@RequestHeader("Authorization") String authHeader) {
        try {
            String token = authHeader.substring(7);
            Long userId = jwtUtil.extractUserId(token);

            List<DailyPlan> plans = dailyPlanService.getAllPlans(userId);
            return ResponseEntity.ok(plans);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
}