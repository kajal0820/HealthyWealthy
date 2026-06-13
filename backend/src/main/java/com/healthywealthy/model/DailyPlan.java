package com.healthywealthy.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

@Document(collection = "daily_plans")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class DailyPlan {

    @Id
    private String id;

    private Long userId;
    private String recommendationId;
    private Integer dayNumber;
    private LocalDate date;
    private List<ExerciseTask> exercises;
    private List<MealTask> meals;
    private PlanStats stats;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    public static class ExerciseTask {
        private String name;
        private Integer sets;
        private Integer reps;
        private Integer duration;
        private String description;
        private Boolean completed;
        private LocalDateTime completedAt;
    }

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    public static class MealTask {
        private String type;
        private String description;
        private Integer calories;
        private List<String> items;
        private Boolean completed;
        private LocalDateTime completedAt;
    }

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    public static class PlanStats {
        private Integer totalTasks;
        private Integer completedTasks;
        private Double completionRate;
        private Integer totalCaloriesTarget;
        private Integer caloriesConsumed;
    }
}