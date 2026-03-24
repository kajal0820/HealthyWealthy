package com.healthywealthy.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDateTime;

@Entity
@Table(name = "users")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class User {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(unique = true, nullable = false)
    private String email;
    
    @Column(nullable = false)
    private String password;
    
    @Column(nullable = false)
    private String fullName;
    
    private Integer age;
    
    private Double weight;
    
    @Enumerated(EnumType.STRING)
    private FitnessGoal fitnessGoal;
    
    private String lifestyle;
    
    @Enumerated(EnumType.STRING)
    private WorkoutTime preferredWorkoutTime;
    
    private LocalDateTime createdAt;
    
    private LocalDateTime updatedAt;
    
    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
        updatedAt = LocalDateTime.now();
    }
    
    @PreUpdate
    protected void onUpdate() {
        updatedAt = LocalDateTime.now();
    }
    
    public enum FitnessGoal {
        MAINTAIN, GAIN_WEIGHT, LOSE_WEIGHT
    }
    
    public enum WorkoutTime {
        MORNING, EVENING
    }
}