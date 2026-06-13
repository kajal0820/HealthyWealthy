package com.healthywealthy.service;

import com.google.gson.Gson;
import com.google.gson.JsonArray;
import com.google.gson.JsonObject;
import okhttp3.*;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import java.io.IOException;
import java.util.concurrent.TimeUnit;

@Service
public class GeminiService {

    @Value("${gemini.api.key}")
    private String apiKey;

    @Value("${gemini.api.url}")
    private String apiUrl;

    private final OkHttpClient client;
    private final Gson gson;
    private static final MediaType JSON = MediaType.get("application/json; charset=utf-8");



    public GeminiService() {
        this.client = new OkHttpClient.Builder()
                .connectTimeout(30, TimeUnit.SECONDS)
                .readTimeout(60, TimeUnit.SECONDS)
                .build();
        this.gson = new Gson();
    }

    public String generateRecommendation(String prompt) throws IOException {
        if (apiKey == null || apiKey.isBlank()) {
            throw new RuntimeException("Gemini API key not configured");
        }

        String url = apiUrl + "?key=" + apiKey;

        JsonObject requestBody = new JsonObject();
        JsonArray contents = new JsonArray();
        JsonObject content = new JsonObject();
        JsonArray parts = new JsonArray();
        JsonObject part = new JsonObject();

        part.addProperty("text", prompt);
        parts.add(part);
        content.add("parts", parts);
        contents.add(content);
        requestBody.add("contents", contents);

        RequestBody body = RequestBody.create(gson.toJson(requestBody), JSON);
        Request request = new Request.Builder()
                .url(url)
                .post(body)
                .addHeader("Content-Type", "application/json")
                .build();

        try (Response response = client.newCall(request).execute()) {
            if (!response.isSuccessful()) {
                String errorBody = response.body() != null ? response.body().string() : "No error details";
                System.err.println("Gemini API Error: " + response.code() + " - " + errorBody);
                throw new IOException("Gemini API call failed: " + response.code() + " - " + errorBody);
            }

            String responseBody = response.body().string();
            System.out.println("Gemini API Response: " + responseBody);

            JsonObject jsonResponse = gson.fromJson(responseBody, JsonObject.class);

            // Check if response has the expected structure
            if (!jsonResponse.has("candidates") || jsonResponse.getAsJsonArray("candidates").size() == 0) {
                throw new IOException("Invalid response from Gemini API: " + responseBody);
            }

            return jsonResponse
                    .getAsJsonArray("candidates")
                    .get(0).getAsJsonObject()
                    .getAsJsonObject("content")
                    .getAsJsonArray("parts")
                    .get(0).getAsJsonObject()
                    .get("text").getAsString();
        }
    }

    public String generateWorkoutPlan(String goal, int age, double weight, String lifestyle, String workoutTime) throws IOException {
        String prompt = String.format(
                "Generate a personalized workout plan for a person with the following details:\n" +
                        "Goal: %s\n" +
                        "Age: %d years\n" +
                        "Weight: %.1f kg\n" +
                        "Lifestyle: %s\n" +
                        "Preferred Workout Time: %s\n\n" +
                        "Provide a detailed 7-day workout routine with specific exercises, sets, reps, and rest periods. " +
                        "Format the response clearly with daily breakdowns.",
                goal, age, weight, lifestyle, workoutTime
        );

        return generateRecommendation(prompt);
    }

    public String generateDietPlan(String goal, int age, double weight, String lifestyle) throws IOException {
        String prompt = String.format(
                "Generate a personalized diet plan for a person with the following details:\n" +
                        "Goal: %s\n" +
                        "Age: %d years\n" +
                        "Weight: %.1f kg\n" +
                        "Lifestyle: %s\n\n" +
                        "Provide a detailed daily meal plan including breakfast, lunch, dinner, and snacks. " +
                        "Include calorie counts and macronutrient breakdown. Format the response clearly.",
                goal, age, weight, lifestyle
        );

        return generateRecommendation(prompt);
    }
}