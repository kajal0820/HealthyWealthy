package com.healthywealthy.repository.mongo;

import com.healthywealthy.model.AIRecommendation;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface AIRecommendationRepository extends MongoRepository<AIRecommendation, String> {
    List<AIRecommendation> findByUserIdOrderByGeneratedAtDesc(Long userId);
    List<AIRecommendation> findByUserId(Long userId);
}