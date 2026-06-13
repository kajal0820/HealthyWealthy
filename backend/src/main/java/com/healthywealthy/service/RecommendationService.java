package com.healthywealthy.service;

import com.healthywealthy.model.AIRecommendation;
import com.healthywealthy.model.User;
import com.healthywealthy.repository.mongo.AIRecommendationRepository;
import com.healthywealthy.repository.mysql.UserRepository;
import org.springframework.stereotype.Service;
import java.time.LocalDateTime;
import java.util.Arrays;
import java.util.List;

@Service
public class RecommendationService {
    
    private final AIRecommendationRepository recommendationRepository;
    private final UserRepository userRepository;
    private final GeminiService geminiService;
    private final DailyPlanService dailyPlanService;

    public RecommendationService(AIRecommendationRepository recommendationRepository,
                                 UserRepository userRepository,
                                 GeminiService geminiService,
                                 DailyPlanService dailyPlanService) {
        this.recommendationRepository = recommendationRepository;
        this.userRepository = userRepository;
        this.geminiService = geminiService;
        this.dailyPlanService = dailyPlanService;
    }

    public AIRecommendation generateRecommendation(Long userId) throws Exception {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        String goal = user.getFitnessGoal() != null ? user.getFitnessGoal().toString() : "MAINTAIN";
        int age = user.getAge() != null ? user.getAge() : 30;
        double weight = user.getWeight() != null ? user.getWeight() : 70.0;
        String lifestyle = user.getLifestyle() != null ? user.getLifestyle() : "Moderate";
        String workoutTime = user.getPreferredWorkoutTime() != null ?
                user.getPreferredWorkoutTime().toString() : "MORNING";

        String workoutPlan = geminiService.generateWorkoutPlan(goal, age, weight, lifestyle, workoutTime);
        String dietPlan = geminiService.generateDietPlan(goal, age, weight, lifestyle);

        AIRecommendation recommendation = new AIRecommendation();
        recommendation.setUserId(userId);
        recommendation.setRecommendationType("FULL_PLAN");
        recommendation.setWorkoutRoutine(workoutPlan);
        recommendation.setAiResponse(dietPlan);
        recommendation.setExercises(extractExercises(workoutPlan));
        recommendation.setDietPlan(extractDietItems(dietPlan));
        recommendation.setGeneratedAt(LocalDateTime.now());

        AIRecommendation savedRec = recommendationRepository.save(recommendation);

        // Generate 30-day daily plans
        dailyPlanService.generate30DayPlans(userId, savedRec.getId(), workoutPlan, dietPlan);

        return savedRec;
    }
    
    public List<AIRecommendation> getUserRecommendations(Long userId) {
        return recommendationRepository.findByUserIdOrderByGeneratedAtDesc(userId);
    }
    
    public AIRecommendation getLatestRecommendation(Long userId) {
        List<AIRecommendation> recommendations = recommendationRepository.findByUserIdOrderByGeneratedAtDesc(userId);
        return recommendations.isEmpty() ? null : recommendations.get(0);
    }
    
    private List<String> extractExercises(String workoutPlan) {
        return Arrays.asList("Push-ups", "Squats", "Lunges", "Plank", "Cardio");
    }
    
    private List<String> extractDietItems(String dietPlan) {
        return Arrays.asList("Breakfast", "Lunch", "Dinner", "Snacks");
    }
}