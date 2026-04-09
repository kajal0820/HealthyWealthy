import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { motion } from "framer-motion";
import { Dumbbell, TrendingUp, Activity, LogOut, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import { toast } from "sonner";


const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;


export default function Dashboard({ token, user, onLogout }) {
  const [profile, setProfile] = useState(null);
  const [latestRec, setLatestRec] = useState(null);
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [todayProgress, setTodayProgress] = useState(null);

  useEffect(() => {
    fetchDashboardData();
  }, []);

const fetchDashboardData = async () => {
  try {
    const [profileRes, recRes, activitiesRes, todayRes] = await Promise.all([
      axios.get(`${BACKEND_URL}/api/users/profile`, {
        headers: { Authorization: `Bearer ${token}` },
      }),
      axios.get(`${BACKEND_URL}/api/recommendations/latest`, {
        headers: { Authorization: `Bearer ${token}` },
      }).catch(() => ({ data: null })),
      axios.get(`${BACKEND_URL}/api/activities`, {
        headers: { Authorization: `Bearer ${token}` },
      }).catch(() => ({ data: [] })),
      axios.get(`${BACKEND_URL}/api/daily-plans/today`, {
        headers: { Authorization: `Bearer ${token}` },
      }).catch(() => ({ data: null }))
    ]);

    setProfile(profileRes.data);
    setLatestRec(recRes.data);
    setActivities(activitiesRes.data.slice(0, 5));
    setTodayProgress(todayRes.data);
  } catch (error) {
    toast.error("Failed to load dashboard data");
  } finally {
    setLoading(false);
  }
};

  const generateRecommendation = async () => {
    try {
      toast.info("Generating AI recommendations...");
      const response = await axios.post(
        `${BACKEND_URL}/api/recommendations/generate`,
        {},
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      setLatestRec(response.data);
      toast.success("AI recommendations generated!");
    } catch (error) {
      toast.error("Failed to generate recommendations");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-primary text-xl">LOADING...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar user={user} onLogout={onLogout} />
      
      <div data-testid="dashboard" className="max-w-7xl mx-auto px-6 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-4xl md:text-6xl font-black tracking-tighter uppercase text-primary mb-2">
            WELCOME BACK, {profile?.fullName?.toUpperCase()}
          </h1>
          <p className="text-muted-foreground mb-12">Your fitness command center.</p>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-12">
            <div className="bg-card border border-border/20 p-6 hover:border-primary/50 transition-colors">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold tracking-[0.2em] uppercase text-muted-foreground">
                  Current Weight
                </span>
                <TrendingUp className="w-5 h-5 text-primary" />
              </div>
              <p className="text-3xl font-black text-foreground">{profile?.weight || 0} KG</p>
            </div>

            <div className="bg-card border border-border/20 p-6 hover:border-primary/50 transition-colors">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold tracking-[0.2em] uppercase text-muted-foreground">
                  Fitness Goal
                </span>
                <Dumbbell className="w-5 h-5 text-primary" />
              </div>
              <p className="text-xl font-bold text-foreground uppercase">
                {profile?.fitnessGoal?.replace("_", " ") || "NOT SET"}
              </p>
            </div>

            <div className="bg-card border border-border/20 p-6 hover:border-primary/50 transition-colors">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold tracking-[0.2em] uppercase text-muted-foreground">
                  Activities Logged
                </span>
                <Activity className="w-5 h-5 text-primary" />
              </div>
              <p className="text-3xl font-black text-foreground">{activities.length}</p>
            </div>

            <div className="bg-card border border-border/20 p-6 hover:border-primary/50 transition-colors">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold tracking-[0.2em] uppercase text-muted-foreground">
                  Workout Time
                </span>
                <Sparkles className="w-5 h-5 text-primary" />
              </div>
              <p className="text-xl font-bold text-foreground uppercase">
                {profile?.preferredWorkoutTime || "NOT SET"}
              </p>
            </div>
          </div>
          {/* Today's Progress Section - NEW */}
          {todayProgress && (
  <div className="bg-card border border-border/20 p-8 mb-8">
    <div className="flex items-center justify-between mb-6">
      <div>
        <h2 className="text-2xl md:text-3xl font-bold tracking-tight uppercase">
          TODAY'S PROGRESS
        </h2>
        <p className="text-muted-foreground mt-2">
          Day {todayProgress.dayNumber} of 30
        </p>
      </div>
      <div className="text-right">
        <p className="text-5xl font-black text-primary">
          {Math.round(todayProgress.stats.completionRate)}%
        </p>
        <p className="text-sm text-muted-foreground">
          {todayProgress.stats.completedTasks}/{todayProgress.stats.totalTasks} tasks
        </p>
      </div>
    </div>

    <div className="w-full bg-muted rounded-full h-4 overflow-hidden mb-6">
      <div 
        className="bg-primary h-4 rounded-full transition-all"
        style={{ width: `${todayProgress.stats.completionRate}%` }}
      />
    </div>

    <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
      <div className="bg-muted p-4">
        <p className="text-xs text-muted-foreground uppercase mb-1">Exercises</p>
        <p className="text-2xl font-bold">
          {todayProgress.exercises.filter(e => e.completed).length}/{todayProgress.exercises.length}
        </p>
      </div>
      <div className="bg-muted p-4">
        <p className="text-xs text-muted-foreground uppercase mb-1">Meals</p>
        <p className="text-2xl font-bold">
          {todayProgress.meals.filter(m => m.completed).length}/{todayProgress.meals.length}
        </p>
      </div>
      <div className="bg-muted p-4">
        <p className="text-xs text-muted-foreground uppercase mb-1">Calories</p>
        <p className="text-2xl font-bold text-primary">
          {todayProgress.stats.caloriesConsumed}
        </p>
      </div>
    </div>

    <Link to="/todays-tasks">
      <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90 uppercase font-bold">
        VIEW TODAY'S TASKS
      </Button>
    </Link>
  </div>
)}

          {/* AI Recommendation Section */}
          <div className="bg-card border border-border/20 p-8 mb-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl md:text-3xl font-bold tracking-tight uppercase">
                AI RECOMMENDATIONS
              </h2>
              <Button
                data-testid="generate-recommendations-btn"
                onClick={generateRecommendation}
                className="bg-primary text-primary-foreground hover:bg-primary/90 uppercase font-bold"
              >
                {latestRec ? "REGENERATE" : "GENERATE"}
              </Button>
            </div>

            {latestRec ? (
              <div>
                <p className="text-muted-foreground mb-4">
                  Generated on {new Date(latestRec.generatedAt).toLocaleDateString()}
                </p>
                <Link to="/recommendations">
                  <Button variant="outline" className="border-primary text-primary hover:bg-primary/10">
                    VIEW FULL PLAN
                  </Button>
                </Link>
              </div>
            ) : (
              <p className="text-muted-foreground">
                No recommendations yet. Click generate to get your personalized AI-powered workout and diet plan.
              </p>
            )}
          </div>

          {/* Recent Activities */}
          <div className="bg-card border border-border/20 p-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl md:text-3xl font-bold tracking-tight uppercase">
                RECENT ACTIVITIES
              </h2>
              <Link to="/activities">
                <Button variant="outline" className="border-primary text-primary hover:bg-primary/10 uppercase font-bold">
                  LOG ACTIVITY
                </Button>
              </Link>
            </div>

            {activities.length > 0 ? (
              <div className="space-y-4">
                {activities.map((activity, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between border-b border-border/20 pb-4"
                  >
                    <div>
                      <p className="font-bold text-foreground uppercase">{activity.activityType}</p>
                      <p className="text-sm text-muted-foreground">
                        {new Date(activity.activityDate).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-primary">{activity.duration} min</p>
                      <p className="text-sm text-muted-foreground">{activity.caloriesBurned || 0} cal</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-muted-foreground">No activities logged yet. Start tracking your workouts!</p>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
