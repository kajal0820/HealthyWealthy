package com.healthywealthy.service;

import com.healthywealthy.model.ActivityLog;
import com.healthywealthy.repository.mongo.ActivityLogRepository;
import org.springframework.stereotype.Service;
import java.time.LocalDateTime;
import java.util.List;

@Service
public class ActivityService {
    
    private final ActivityLogRepository activityLogRepository;
    
    public ActivityService(ActivityLogRepository activityLogRepository) {
        this.activityLogRepository = activityLogRepository;
    }
    
    public ActivityLog logActivity(ActivityLog activity) {
        activity.setCreatedAt(LocalDateTime.now());
        if (activity.getActivityDate() == null) {
            activity.setActivityDate(LocalDateTime.now());
        }
        return activityLogRepository.save(activity);
    }
    
    public List<ActivityLog> getUserActivities(Long userId) {
        return activityLogRepository.findByUserIdOrderByActivityDateDesc(userId);
    }
    
    public void deleteActivity(String activityId) {
        activityLogRepository.deleteById(activityId);
    }
}