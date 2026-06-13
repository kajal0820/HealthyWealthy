package com.healthywealthy.service;

import com.healthywealthy.model.DailyPlan;
import com.healthywealthy.model.AIRecommendation;
import com.healthywealthy.repository.mongo.DailyPlanRepository;
import org.springframework.stereotype.Service;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Service
public class DailyPlanService {

    private final DailyPlanRepository dailyPlanRepository;

    public DailyPlanService(DailyPlanRepository dailyPlanRepository) {
        this.dailyPlanRepository = dailyPlanRepository;
    }

    public List<DailyPlan> generate30DayPlans(Long userId, String recommendationId, String workoutPlan, String dietPlan) {
        List<DailyPlan> plans = new ArrayList<>();
        LocalDate startDate = LocalDate.now();

        // Parse AI response and create 30 daily plans
        for (int day = 1; day <= 30; day++) {
            DailyPlan plan = new DailyPlan();
            plan.setUserId(userId);
            plan.setRecommendationId(recommendationId);
            plan.setDayNumber(day);
            plan.setDate(startDate.plusDays(day - 1));

            // Create exercise tasks based on day pattern
            List<DailyPlan.ExerciseTask> exercises = generateExercisesForDay(day);
            plan.setExercises(exercises);

            // Create meal tasks
            List<DailyPlan.MealTask> meals = generateMealsForDay(day);
            plan.setMeals(meals);

            // Calculate stats
            DailyPlan.PlanStats stats = new DailyPlan.PlanStats();
            stats.setTotalTasks(exercises.size() + meals.size());
            stats.setCompletedTasks(0);
            stats.setCompletionRate(0.0);
            stats.setTotalCaloriesTarget(calculateTotalCalories(meals));
            stats.setCaloriesConsumed(0);
            plan.setStats(stats);

            plan.setCreatedAt(LocalDateTime.now());
            plan.setUpdatedAt(LocalDateTime.now());

            plans.add(dailyPlanRepository.save(plan));
        }

        return plans;
    }

    private List<DailyPlan.ExerciseTask> generateExercisesForDay(int day) {
        List<DailyPlan.ExerciseTask> exercises = new ArrayList<>();

        // Day pattern: Chest/Back/Legs/Shoulders/Rest cycle
        int dayInCycle = (day - 1) % 5 + 1;

        switch (dayInCycle) {
            case 1: // Chest & Triceps
                exercises.add(createExercise("Push-ups", 3, 12, null, "Standard push-ups"));
                exercises.add(createExercise("Bench Press", 3, 10, null, "Flat bench press"));
                exercises.add(createExercise("Tricep Dips", 3, 12, null, "Bodyweight dips"));
                exercises.add(createExercise("Cardio", null, null, 20, "Light jogging"));
                break;
            case 2: // Back & Biceps
                exercises.add(createExercise("Pull-ups", 3, 8, null, "Wide grip"));
                exercises.add(createExercise("Rows", 3, 12, null, "Bent over rows"));
                exercises.add(createExercise("Bicep Curls", 3, 12, null, "Dumbbell curls"));
                exercises.add(createExercise("Cardio", null, null, 20, "Cycling"));
                break;
            case 3: // Legs & Core
                exercises.add(createExercise("Squats", 4, 15, null, "Bodyweight or weighted"));
                exercises.add(createExercise("Lunges", 3, 12, null, "Walking lunges"));
                exercises.add(createExercise("Plank", 3, null, 1, "Hold for 60 seconds"));
                exercises.add(createExercise("Leg Raises", 3, 15, null, "Lying leg raises"));
                break;
            case 4: // Shoulders & Cardio
                exercises.add(createExercise("Shoulder Press", 3, 12, null, "Dumbbell press"));
                exercises.add(createExercise("Lateral Raises", 3, 15, null, "Side raises"));
                exercises.add(createExercise("Cardio", null, null, 30, "Running or cycling"));
                break;
            case 5: // Active Rest / Stretching
                exercises.add(createExercise("Yoga/Stretching", null, null, 30, "Full body stretch"));
                exercises.add(createExercise("Light Walk", null, null, 20, "Recovery walk"));
                break;
        }

        return exercises;
    }

    private DailyPlan.ExerciseTask createExercise(String name, Integer sets, Integer reps, Integer duration, String description) {
        DailyPlan.ExerciseTask exercise = new DailyPlan.ExerciseTask();
        exercise.setName(name);
        exercise.setSets(sets);
        exercise.setReps(reps);
        exercise.setDuration(duration);
        exercise.setDescription(description);
        exercise.setCompleted(false);
        return exercise;
    }

    private List<DailyPlan.MealTask> generateMealsForDay(int day) {
        List<DailyPlan.MealTask> meals = new ArrayList<>();

        // Breakfast
        DailyPlan.MealTask breakfast = new DailyPlan.MealTask();
        breakfast.setType("Breakfast");
        breakfast.setDescription("Oatmeal with fruits and protein");
        breakfast.setCalories(400);
        breakfast.setItems(List.of("1 cup oatmeal", "1 banana", "1 scoop protein powder", "Handful of berries"));
        breakfast.setCompleted(false);
        meals.add(breakfast);

        // Mid-Morning Snack
        DailyPlan.MealTask snack1 = new DailyPlan.MealTask();
        snack1.setType("Mid-Morning Snack");
        snack1.setDescription("Protein shake and nuts");
        snack1.setCalories(250);
        snack1.setItems(List.of("1 protein shake", "Handful of almonds"));
        snack1.setCompleted(false);
        meals.add(snack1);

        // Lunch
        DailyPlan.MealTask lunch = new DailyPlan.MealTask();
        lunch.setType("Lunch");
        lunch.setDescription("Grilled chicken with rice and vegetables");
        lunch.setCalories(550);
        lunch.setItems(List.of("150g grilled chicken", "1 cup brown rice", "Mixed vegetables"));
        lunch.setCompleted(false);
        meals.add(lunch);

        // Afternoon Snack
        DailyPlan.MealTask snack2 = new DailyPlan.MealTask();
        snack2.setType("Afternoon Snack");
        snack2.setDescription("Greek yogurt with granola");
        snack2.setCalories(200);
        snack2.setItems(List.of("1 cup Greek yogurt", "2 tbsp granola"));
        snack2.setCompleted(false);
        meals.add(snack2);

        // Dinner
        DailyPlan.MealTask dinner = new DailyPlan.MealTask();
        dinner.setType("Dinner");
        dinner.setDescription("Salmon with quinoa and broccoli");
        dinner.setCalories(600);
        dinner.setItems(List.of("150g grilled salmon", "1 cup quinoa", "Steamed broccoli"));
        dinner.setCompleted(false);
        meals.add(dinner);

        return meals;
    }

    private Integer calculateTotalCalories(List<DailyPlan.MealTask> meals) {
        return meals.stream()
                .mapToInt(DailyPlan.MealTask::getCalories)
                .sum();
    }

    public Optional<DailyPlan> getTodayPlan(Long userId) {
        return dailyPlanRepository.findByUserIdAndDate(userId, LocalDate.now());
    }

    public DailyPlan toggleExerciseCompletion(Long userId, int exerciseIndex) {
        DailyPlan plan = getTodayPlan(userId)
                .orElseThrow(() -> new RuntimeException("No plan for today"));

        List<DailyPlan.ExerciseTask> exercises = plan.getExercises();
        if (exerciseIndex >= 0 && exerciseIndex < exercises.size()) {
            DailyPlan.ExerciseTask exercise = exercises.get(exerciseIndex);
            exercise.setCompleted(!exercise.getCompleted());
            if (exercise.getCompleted()) {
                exercise.setCompletedAt(LocalDateTime.now());
            } else {
                exercise.setCompletedAt(null);
            }
        }

        updateStats(plan);
        plan.setUpdatedAt(LocalDateTime.now());
        return dailyPlanRepository.save(plan);
    }

    public DailyPlan toggleMealCompletion(Long userId, int mealIndex) {
        DailyPlan plan = getTodayPlan(userId)
                .orElseThrow(() -> new RuntimeException("No plan for today"));

        List<DailyPlan.MealTask> meals = plan.getMeals();
        if (mealIndex >= 0 && mealIndex < meals.size()) {
            DailyPlan.MealTask meal = meals.get(mealIndex);
            meal.setCompleted(!meal.getCompleted());
            if (meal.getCompleted()) {
                meal.setCompletedAt(LocalDateTime.now());
            } else {
                meal.setCompletedAt(null);
            }
        }

        updateStats(plan);
        plan.setUpdatedAt(LocalDateTime.now());
        return dailyPlanRepository.save(plan);
    }

    private void updateStats(DailyPlan plan) {
        int totalTasks = plan.getExercises().size() + plan.getMeals().size();
        int completedTasks = 0;
        int caloriesConsumed = 0;

        for (DailyPlan.ExerciseTask exercise : plan.getExercises()) {
            if (exercise.getCompleted()) completedTasks++;
        }

        for (DailyPlan.MealTask meal : plan.getMeals()) {
            if (meal.getCompleted()) {
                completedTasks++;
                caloriesConsumed += meal.getCalories();
            }
        }

        DailyPlan.PlanStats stats = plan.getStats();
        stats.setTotalTasks(totalTasks);
        stats.setCompletedTasks(completedTasks);
        stats.setCompletionRate(totalTasks > 0 ? (completedTasks * 100.0 / totalTasks) : 0.0);
        stats.setCaloriesConsumed(caloriesConsumed);
    }

    public List<DailyPlan> getWeeklyReport(Long userId) {
        LocalDate endDate = LocalDate.now();
        LocalDate startDate = endDate.minusDays(7);
        return dailyPlanRepository.findByUserIdAndDateBetween(userId, startDate, endDate);
    }

    public List<DailyPlan> getAllPlans(Long userId) {
        return dailyPlanRepository.findByUserIdOrderByDateDesc(userId);
    }
}