import { useState, useEffect } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { CheckCircle2, Circle, Calendar, TrendingUp } from "lucide-react";
import Navbar from "@/components/Navbar";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;

export default function TodaysTasks({ token, user, onLogout }) {
  const [todayPlan, setTodayPlan] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchTodayPlan();
  }, []);

  const fetchTodayPlan = async () => {
    try {
      console.log("🔍 Fetching today's plan...");
      console.log("Backend URL:", BACKEND_URL);
      console.log("Token:", token ? "Present" : "Missing");
      
      const response = await axios.get(`${BACKEND_URL}/api/daily-plans/today`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      
      console.log("✅ Today's plan loaded:", response.data);
      setTodayPlan(response.data);
      toast.success("Today's plan loaded!");
    } catch (error) {
      console.error("❌ Error loading plan:", error);
      console.error("Error response:", error.response);
      
      if (error.response?.status === 404) {
        console.log("📭 No plan for today");
        toast.error("No plan for today. Generate a 30-day plan first!", {
          duration: 5000,
          action: {
            label: "Go to Dashboard",
            onClick: () => navigate("/dashboard")
          }
        });
      } else if (error.response?.status === 401) {
        toast.error("Session expired. Please login again.");
        navigate("/login");
      } else {
        toast.error("Failed to load today's plan. Check console for details.");
      }
    } finally {
      setLoading(false);
    }
  };

  const toggleExercise = async (exerciseIndex) => {
    try {
      const response = await axios.post(
        `${BACKEND_URL}/api/daily-plans/today/exercise/${exerciseIndex}/toggle`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setTodayPlan(response.data);
      toast.success("Exercise updated!");
    } catch (error) {
      console.error("Error toggling exercise:", error);
      toast.error("Failed to update exercise");
    }
  };

  const toggleMeal = async (mealIndex) => {
    try {
      const response = await axios.post(
        `${BACKEND_URL}/api/daily-plans/today/meal/${mealIndex}/toggle`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setTodayPlan(response.data);
      toast.success("Meal updated!");
    } catch (error) {
      console.error("Error toggling meal:", error);
      toast.error("Failed to update meal");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-primary text-xl">LOADING...</p>
      </div>
    );
  }

  if (!todayPlan) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar user={user} onLogout={onLogout} />
        <div className="max-w-4xl mx-auto px-6 py-12 text-center">
          <h1 className="text-4xl font-black uppercase text-primary mb-4">NO PLAN FOR TODAY</h1>
          <p className="text-muted-foreground mb-8">
            Generate a 30-day fitness plan from your dashboard to get started!
          </p>
          <button
            onClick={() => navigate("/dashboard")}
            className="bg-primary text-primary-foreground px-8 py-3 uppercase font-bold hover:bg-primary/90"
          >
            GO TO DASHBOARD
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar user={user} onLogout={onLogout} />
      
      <div data-testid="todays-tasks-page" className="max-w-4xl mx-auto px-6 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-4xl md:text-6xl font-black tracking-tighter uppercase text-primary mb-2">
                TODAY'S TASKS
              </h1>
              <div className="flex items-center gap-4 text-muted-foreground">
                <Calendar className="w-5 h-5" />
                <span>Day {todayPlan.dayNumber} of 30</span>
                <span>•</span>
                <span>{new Date(todayPlan.date).toLocaleDateString("en-US", { 
                  weekday: "long", 
                  month: "long", 
                  day: "numeric" 
                })}</span>
              </div>
            </div>
          </div>

          {/* Progress Card */}
          <div className="bg-card border border-border/20 p-8 mb-8">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h2 className="text-2xl md:text-3xl font-bold tracking-tight uppercase">
                  TODAY'S PROGRESS
                </h2>
                <p className="text-muted-foreground mt-2">
                  {todayPlan.stats.completedTasks} of {todayPlan.stats.totalTasks} tasks completed
                </p>
              </div>
              <div className="text-right">
                <div className="text-5xl font-black text-primary">
                  {Math.round(todayPlan.stats.completionRate)}%
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground mt-2">
                  <TrendingUp className="w-4 h-4" />
                  <span>{todayPlan.stats.caloriesConsumed} / {todayPlan.stats.totalCaloriesTarget} cal</span>
                </div>
              </div>
            </div>
            
            <div className="w-full bg-muted rounded-full h-4 overflow-hidden">
              <motion.div 
                className="bg-primary h-4 rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${todayPlan.stats.completionRate}%` }}
                transition={{ duration: 0.8, ease: "easeOut" }}
              />
            </div>
          </div>

          {/* Exercises Section */}
          <div className="bg-card border border-border/20 p-8 mb-8">
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight uppercase mb-6 flex items-center gap-3">
              <span>EXERCISES</span>
              <span className="text-lg font-normal text-muted-foreground">
                ({todayPlan.exercises.filter(e => e.completed).length}/{todayPlan.exercises.length})
              </span>
            </h2>
            
            <div className="space-y-3">
              {todayPlan.exercises.map((exercise, index) => (
                <motion.button
                  key={index}
                  data-testid={`exercise-item-${index}`}
                  onClick={() => toggleExercise(index)}
                  className="w-full flex items-start gap-4 p-5 bg-muted hover:bg-muted/80 transition-all text-left group"
                  whileHover={{ x: 4 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className="flex-shrink-0 mt-1">
                    {exercise.completed ? (
                      <CheckCircle2 className="w-7 h-7 text-primary" />
                    ) : (
                      <Circle className="w-7 h-7 text-muted-foreground group-hover:text-primary transition-colors" />
                    )}
                  </div>
                  
                  <div className="flex-1">
                    <p className={`font-bold text-lg mb-1 ${
                      exercise.completed ? "line-through text-muted-foreground" : "text-foreground"
                    }`}>
                      {exercise.name}
                    </p>
                    
                    <div className="flex flex-wrap gap-3 text-sm text-muted-foreground">
                      {exercise.sets && exercise.reps && (
                        <span className="bg-background px-3 py-1 rounded">
                          {exercise.sets} sets × {exercise.reps} reps
                        </span>
                      )}
                      {exercise.duration && (
                        <span className="bg-background px-3 py-1 rounded">
                          {exercise.duration} minutes
                        </span>
                      )}
                    </div>
                    
                    {exercise.description && (
                      <p className="text-sm text-muted-foreground mt-2">
                        {exercise.description}
                      </p>
                    )}
                    
                    {exercise.completed && exercise.completedAt && (
                      <p className="text-xs text-primary mt-2">
                        ✓ Completed at {new Date(exercise.completedAt).toLocaleTimeString()}
                      </p>
                    )}
                  </div>
                </motion.button>
              ))}
            </div>
          </div>

          {/* Meals Section */}
          <div className="bg-card border border-border/20 p-8">
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight uppercase mb-6 flex items-center gap-3">
              <span>MEALS</span>
              <span className="text-lg font-normal text-muted-foreground">
                ({todayPlan.meals.filter(m => m.completed).length}/{todayPlan.meals.length})
              </span>
            </h2>
            
            <div className="space-y-3">
              {todayPlan.meals.map((meal, index) => (
                <motion.button
                  key={index}
                  data-testid={`meal-item-${index}`}
                  onClick={() => toggleMeal(index)}
                  className="w-full flex items-start gap-4 p-5 bg-muted hover:bg-muted/80 transition-all text-left group"
                  whileHover={{ x: 4 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className="flex-shrink-0 mt-1">
                    {meal.completed ? (
                      <CheckCircle2 className="w-7 h-7 text-primary" />
                    ) : (
                      <Circle className="w-7 h-7 text-muted-foreground group-hover:text-primary transition-colors" />
                    )}
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <p className={`font-bold text-lg ${
                        meal.completed ? "line-through text-muted-foreground" : "text-foreground"
                      }`}>
                        {meal.type}
                      </p>
                      <span className="text-sm font-bold text-primary">
                        {meal.calories} cal
                      </span>
                    </div>
                    
                    <p className="text-sm text-muted-foreground mb-2">
                      {meal.description}
                    </p>
                    
                    {meal.items && meal.items.length > 0 && (
                      <ul className="text-sm text-muted-foreground space-y-1 mt-2">
                        {meal.items.map((item, i) => (
                          <li key={i} className="flex items-center gap-2">
                            <span className="w-1.5 h-1.5 bg-primary rounded-full" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    )}
                    
                    {meal.completed && meal.completedAt && (
                      <p className="text-xs text-primary mt-2">
                        ✓ Completed at {new Date(meal.completedAt).toLocaleTimeString()}
                      </p>
                    )}
                  </div>
                </motion.button>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}