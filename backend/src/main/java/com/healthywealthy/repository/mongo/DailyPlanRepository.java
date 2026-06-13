package com.healthywealthy.repository.mongo;

import com.healthywealthy.model.DailyPlan;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Repository
public interface DailyPlanRepository extends MongoRepository<DailyPlan, String> {
    Optional<DailyPlan> findByUserIdAndDate(Long userId, LocalDate date);
    List<DailyPlan> findByUserIdOrderByDateDesc(Long userId);
    List<DailyPlan> findByUserIdAndRecommendationIdOrderByDayNumberAsc(Long userId, String recommendationId);
    List<DailyPlan> findByUserIdAndDateBetween(Long userId, LocalDate startDate, LocalDate endDate);
}