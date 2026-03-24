import { useState, useEffect } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import Navbar from "@/components/Navbar";
import { toast } from "sonner";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;

export default function ProgressHistory({ token, user, onLogout }) {
  const [activities, setActivities] = useState([]);
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [activitiesRes, recsRes] = await Promise.all([
        axios.get(`${BACKEND_URL}/api/activities`, {
          headers: { Authorization: `Bearer ${token}` },
        }),
        axios.get(`${BACKEND_URL}/api/recommendations`, {
          headers: { Authorization: `Bearer ${token}` },
        }),
      ]);
      setActivities(activitiesRes.data);
      setRecommendations(recsRes.data);
    } catch (error) {
      toast.error("Failed to load progress data");
    } finally {
      setLoading(false);
    }
  };

  const chartData = activities
    .slice(0, 7)
    .reverse()
    .map((activity) => ({
      name: new Date(activity.activityDate).toLocaleDateString("en-US", { month: "short", day: "numeric" }),
      duration: activity.duration,
      calories: activity.caloriesBurned || 0,
    }));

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

      <div data-testid="progress-history-page" className="max-w-7xl mx-auto px-6 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-4xl md:text-6xl font-black tracking-tighter uppercase text-primary mb-2">
            PROGRESS HISTORY
          </h1>
          <p className="text-muted-foreground mb-12">Track your fitness journey over time.</p>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div className="bg-card border border-border/20 p-6">
              <p className="text-xs font-bold tracking-[0.2em] uppercase text-muted-foreground mb-2">
                Total Activities
              </p>
              <p className="text-4xl font-black text-primary">{activities.length}</p>
            </div>
            <div className="bg-card border border-border/20 p-6">
              <p className="text-xs font-bold tracking-[0.2em] uppercase text-muted-foreground mb-2">
                Total Duration
              </p>
              <p className="text-4xl font-black text-primary">
                {activities.reduce((sum, a) => sum + a.duration, 0)} min
              </p>
            </div>
            <div className="bg-card border border-border/20 p-6">
              <p className="text-xs font-bold tracking-[0.2em] uppercase text-muted-foreground mb-2">
                Total Calories
              </p>
              <p className="text-4xl font-black text-primary">
                {activities.reduce((sum, a) => sum + (a.caloriesBurned || 0), 0)} cal
              </p>
            </div>
          </div>

          {/* Activity Chart */}
          {chartData.length > 0 && (
            <div className="bg-card border border-border/20 p-8 mb-12">
              <h2 className="text-2xl md:text-3xl font-bold tracking-tight uppercase mb-8">
                RECENT ACTIVITY TREND
              </h2>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#27272A" />
                  <XAxis dataKey="name" stroke="#A1A1AA" />
                  <YAxis stroke="#A1A1AA" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#0A0A0A",
                      border: "1px solid #27272A",
                      borderRadius: "4px",
                    }}
                  />
                  <Bar dataKey="duration" fill="#39FF14" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}

          {/* Recommendation History */}
          <div className="bg-card border border-border/20 p-8">
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight uppercase mb-6">
              AI RECOMMENDATION HISTORY
            </h2>
            {recommendations.length > 0 ? (
              <div className="space-y-4">
                {recommendations.map((rec, index) => (
                  <div key={rec.id} className="border-b border-border/20 pb-4">
                    <p className="font-bold text-foreground uppercase">{rec.recommendationType}</p>
                    <p className="text-sm text-muted-foreground">
                      Generated on {new Date(rec.generatedAt).toLocaleDateString()}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-muted-foreground">No recommendations generated yet.</p>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}