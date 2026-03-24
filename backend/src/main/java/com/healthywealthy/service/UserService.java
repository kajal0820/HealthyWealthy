package com.healthywealthy.service;

import com.healthywealthy.model.User;
import com.healthywealthy.repository.mysql.UserRepository;
import org.springframework.stereotype.Service;
import java.util.Optional;

@Service
public class UserService {
    
    private final UserRepository userRepository;
    
    public UserService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }
    
    public Optional<User> getUserById(Long id) {
        return userRepository.findById(id);
    }
    
    public User updateUserProfile(Long userId, User updateRequest) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        if (updateRequest.getFullName() != null) {
            user.setFullName(updateRequest.getFullName());
        }
        if (updateRequest.getAge() != null) {
            user.setAge(updateRequest.getAge());
        }
        if (updateRequest.getWeight() != null) {
            user.setWeight(updateRequest.getWeight());
        }
        if (updateRequest.getFitnessGoal() != null) {
            user.setFitnessGoal(updateRequest.getFitnessGoal());
        }
        if (updateRequest.getLifestyle() != null) {
            user.setLifestyle(updateRequest.getLifestyle());
        }
        if (updateRequest.getPreferredWorkoutTime() != null) {
            user.setPreferredWorkoutTime(updateRequest.getPreferredWorkoutTime());
        }
        
        return userRepository.save(user);
    }
}