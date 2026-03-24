package com.healthywealthy.controller;

import com.healthywealthy.model.ActivityLog;
import com.healthywealthy.security.JwtUtil;
import com.healthywealthy.service.ActivityService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/activities")
public class ActivityController {
    
    private final ActivityService activityService;
    private final JwtUtil jwtUtil;
    
    public ActivityController(ActivityService activityService, JwtUtil jwtUtil) {
        this.activityService = activityService;
        this.jwtUtil = jwtUtil;
    }
    
    @PostMapping
    public ResponseEntity<?> logActivity(@RequestHeader("Authorization") String authHeader,
                                        @RequestBody ActivityLog activity) {
        try {
            String token = authHeader.substring(7);
            Long userId = jwtUtil.extractUserId(token);
            
            activity.setUserId(userId);
            ActivityLog savedActivity = activityService.logActivity(activity);
            return ResponseEntity.ok(savedActivity);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
    
    @GetMapping
    public ResponseEntity<?> getUserActivities(@RequestHeader("Authorization") String authHeader) {
        try {
            String token = authHeader.substring(7);
            Long userId = jwtUtil.extractUserId(token);
            
            List<ActivityLog> activities = activityService.getUserActivities(userId);
            return ResponseEntity.ok(activities);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
    
    @DeleteMapping("/{activityId}")
    public ResponseEntity<?> deleteActivity(@PathVariable String activityId) {
        try {
            activityService.deleteActivity(activityId);
            return ResponseEntity.ok("Activity deleted successfully");
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
}