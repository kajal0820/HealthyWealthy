package com.healthywealthy.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import java.time.LocalDateTime;
import java.util.Map;

@Document(collection = "activity_logs")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class ActivityLog {
    
    @Id
    private String id;
    
    private Long userId;
    
    private LocalDateTime activityDate;
    
    private String activityType;
    
    private Integer duration;
    
    private Integer caloriesBurned;
    
    private Map<String, Object> additionalDetails;
    
    private LocalDateTime createdAt;
}