import { useState, useEffect } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { Calendar, TrendingUp, Award, Flame } from "lucide-react";
import Navbar from "@/components/Navbar";
import { toast } from "sonner";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;

export default function DailyReport({ token, user, onLogout }) {
  const [weeklyReport, setWeeklyReport] = useState([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalDays: 0,
    completedDays: 0,
    averageCompletion: 0,
    streak: 0,
    totalCalories: 0
  });

  useEffect(() => {
    fetchWeeklyReport();
  }, []);

  const fetchWeeklyReport = async () => {
    try {
      const response = await axios.get(`${BACKEND_URL}/api/daily-plans/weekly-report`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setWeeklyReport(response.data);
      calculateStats(response.data);
    } catch (error) {
      toast.error("Failed to load report");
    } finally {
      setLoading(false);
    }
  };

  const calculateStats = (data) => {
    if (data.length === 0) return;

    const totalDays = data.length;
    const completedDays = data.filter(day => day.stats.completionRate === 100).length;
    const avgCompletion = data.reduce((sum, day) => sum + day.stats.completionRate, 0) / totalDays;
    
    // Calculate streak
    let currentStreak = 0;
    const sortedData = [...data].sort((a, b) => new Date(b.date) - new Date(a.date));
    for (let day of sortedData) {
      if (day.stats.completionRate === 100) {
        currentStreak++;
      } else {
        break;
      }
    }

    const totalCalories = data.reduce((sum, day) => sum + day.stats.caloriesConsumed, 0);

    setStats({
      totalDays,
      completedDays,
      averageCompletion: avgCompletion,
      streak: currentStreak,
      totalCalories
    });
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
      
      <div data-testid="daily-report-page" className="max-w-7xl mx-auto px-6 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-4xl md:text-6xl font-black tracking-tighter uppercase text-primary mb-2">
            WEEKLY REPORT
          </h1>
          <p className="text-muted-foreground mb-12">Your fitness journey progress</p>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
            <div className="bg-card border border-border/20 p-6 hover:border-primary/50 transition-colors">
              <div className="flex items-center justify-between mb-3">
                <Calendar className="w-8 h-8 text-primary" />
              </div>
              <p className="text-xs font-bold tracking-[0.2em] uppercase text-muted-foreground mb-2">
                Days Tracked
              </p>
              <p className="text-4xl font-black text-foreground">{stats.totalDays}</p>
            </div>

            <div className="bg-card border border-border/20 p-6 hover:border-primary/50 transition-colors">
              <div className="flex items-center justify-between mb-3">
                <Award className="w-8 h-8 text-primary" />
              </div>
              <p className="text-xs font-bold tracking-[0.2em] uppercase text-muted-foreground mb-2">
                Perfect Days
              </p>
              <p className="text-4xl font-black text-foreground">{stats.completedDays}</p>
            </div>

            <div className="bg-card border border-border/20 p-6 hover:border-primary/50 transition-colors">
              <div className="flex items-center justify-between mb-3">
                <Flame className="w-8 h-8 text-primary" />
              </div>
              <p className="text-xs font-bold tracking-[0.2em] uppercase text-muted-foreground mb-2">
                Current Streak
              </p>
              <p className="text-4xl font-black text-foreground">{stats.streak} 🔥</p>
            </div>

            <div className="bg-card border border-border/20 p-6 hover:border-primary/50 transition-colors">
              <div className="flex items-center justify-between mb-3">
                <TrendingUp className="w-8 h-8 text-primary" />
              </div>
              <p className="text-xs font-bold tracking-[0.2em] uppercase text-muted-foreground mb-2">
                Avg Completion
              </p>
              <p className="text-4xl font-black text-foreground">{Math.round(stats.averageCompletion)}%</p>
            </div>
          </div>

          {/* Daily Breakdown */}
          <div className="bg-card border border-border/20 p-8">
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight uppercase mb-8">
              DAILY BREAKDOWN
            </h2>

            {weeklyReport.length === 0 ? (
              <p className="text-muted-foreground text-center py-12">
                No data yet. Start completing your daily tasks!
              </p>
            ) : (
              <div className="space-y-4">
                {weeklyReport.map((day, index) => (
                  <motion.div
                    key={day.id}
                    className="border border-border/20 p-6 hover:border-primary/50 transition-colors"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <p className="text-lg font-bold">
                          {new Date(day.date).toLocaleDateString("en-US", { 
                            weekday: "long", 
                            month: "long", 
                            day: "numeric" 
                          })}
                        </p>
                        <p className="text-sm text-muted-foreground">Day {day.dayNumber} of 30</p>
                      </div>
                      <div className="text-right">
                        <p className={`text-3xl font-black ${
                          day.stats.completionRate === 100 ? "text-primary" : "text-foreground"
                        }`}>
                          {Math.round(day.stats.completionRate)}%
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {day.stats.completedTasks}/{day.stats.totalTasks} tasks
                        </p>
                      </div>
                    </div>

                    <div className="w-full bg-muted rounded-full h-3 overflow-hidden mb-4">
                      <div 
                        className={`h-3 rounded-full transition-all ${
                          day.stats.completionRate === 100 ? "bg-primary" : "bg-primary/70"
                        }`}
                        style={{ width: `${day.stats.completionRate}%` }}
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <p className="text-muted-foreground">Exercises</p>
                        <p className="font-bold">
                          {day.exercises.filter(e => e.completed).length}/{day.exercises.length} completed
                        </p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Meals</p>
                        <p className="font-bold">
                          {day.meals.filter(m => m.completed).length}/{day.meals.length} completed
                        </p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Calories</p>
                        <p className="font-bold text-primary">
                          {day.stats.caloriesConsumed} cal
                        </p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Status</p>
                        <p className="font-bold">
                          {day.stats.completionRate === 100 ? "✓ Perfect" : 
                           day.stats.completionRate >= 70 ? "Good" : "Needs Work"}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>

          {/* Motivational Message */}
          {stats.streak >= 3 && (
            <motion.div
              className="bg-primary/10 border border-primary/20 p-8 mt-8 text-center"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <Flame className="w-12 h-12 text-primary mx-auto mb-4" />
              <h3 className="text-2xl font-black uppercase mb-2">
                {stats.streak} DAY STREAK! 🔥
              </h3>
              <p className="text-muted-foreground">
                You're on fire! Keep up the amazing work!
              </p>
            </motion.div>
          )}
        </motion.div>
      </div>
    </div>
  );
}