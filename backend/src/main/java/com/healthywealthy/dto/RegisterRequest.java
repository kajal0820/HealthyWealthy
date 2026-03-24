package com.healthywealthy.dto;

import lombok.Data;
import com.healthywealthy.model.User.FitnessGoal;
import com.healthywealthy.model.User.WorkoutTime;

@Data
public class RegisterRequest {
    private String email;
    private String password;
    private String fullName;
    private Integer age;
    private Double weight;
    private FitnessGoal fitnessGoal;
    private String lifestyle;
    private WorkoutTime preferredWorkoutTime;
}