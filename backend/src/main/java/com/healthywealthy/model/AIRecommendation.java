package com.healthywealthy.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import java.time.LocalDateTime;
import java.util.List;

@Document(collection = "ai_recommendations")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class AIRecommendation {
    
    @Id
    private String id;
    
    private Long userId;
    
    private String recommendationType;
    
    private List<String> exercises;
    
    private List<String> dietPlan;
    
    private String workoutRoutine;
    
    private String aiResponse;
    
    private LocalDateTime generatedAt;
}