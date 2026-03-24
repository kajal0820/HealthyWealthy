# Healthy Wealthy - Project Download Instructions

## Files to Copy Manually:

### Backend (Java Spring Boot)
1. pom.xml
2. src/main/java/com/healthywealthy/**/*.java (all Java files)
3. src/main/resources/application.properties

### Frontend (React)
1. package.json
2. tailwind.config.js
3. src/**/*.js (all JS files)
4. src/**/*.css (all CSS files)

### Configuration
1. backend/.env (if needed)
2. frontend/.env
3. design_guidelines.json

## Setup After Download:
```bash
# Backend
cd backend
mvn clean install
java -jar target/healthy-wealthy-1.0.0.jar

# Frontend
cd frontend
yarn install
yarn start
```

## Important Files List:
/app/backend/src/main/java/com/healthywealthy/security/JwtUtil.java
/app/backend/src/main/java/com/healthywealthy/security/JwtAuthenticationFilter.java
/app/backend/src/main/java/com/healthywealthy/security/SecurityConfig.java
/app/backend/src/main/java/com/healthywealthy/HealthyWealthyApplication.java
/app/backend/src/main/java/com/healthywealthy/controller/AuthController.java
/app/backend/src/main/java/com/healthywealthy/controller/UserController.java
/app/backend/src/main/java/com/healthywealthy/controller/HealthController.java
/app/backend/src/main/java/com/healthywealthy/controller/ActivityController.java
/app/backend/src/main/java/com/healthywealthy/controller/RecommendationController.java
/app/backend/src/main/java/com/healthywealthy/model/ActivityLog.java
/app/backend/src/main/java/com/healthywealthy/model/User.java
/app/backend/src/main/java/com/healthywealthy/model/AIRecommendation.java
/app/backend/src/main/java/com/healthywealthy/dto/RegisterRequest.java
/app/backend/src/main/java/com/healthywealthy/dto/LoginRequest.java
/app/backend/src/main/java/com/healthywealthy/dto/AuthResponse.java
/app/backend/src/main/java/com/healthywealthy/config/WebConfig.java
/app/backend/src/main/java/com/healthywealthy/service/ActivityService.java
/app/backend/src/main/java/com/healthywealthy/service/GeminiService.java
/app/backend/src/main/java/com/healthywealthy/service/AuthService.java
/app/backend/src/main/java/com/healthywealthy/service/RecommendationService.java
/app/frontend/src/hooks/use-toast.js
/app/frontend/src/App.js
/app/frontend/src/index.js
/app/frontend/src/pages/ProgressHistory.js
/app/frontend/src/pages/Dashboard.js
/app/frontend/src/pages/Login.js
/app/frontend/src/pages/ActivityTracker.js
/app/frontend/src/pages/ProfileSetup.js
/app/frontend/src/pages/Recommendations.js
/app/frontend/src/pages/LandingPage.js
/app/frontend/src/pages/Register.js
/app/frontend/src/components/Navbar.js
/app/frontend/src/lib/utils.js
