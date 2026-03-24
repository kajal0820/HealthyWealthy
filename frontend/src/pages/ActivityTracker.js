import { useState, useEffect } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import Navbar from "@/components/Navbar";
import { toast } from "sonner";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;

export default function ActivityTracker({ token, user, onLogout }) {
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState({
    activityType: "",
    duration: "",
    caloriesBurned: "",
  });

  useEffect(() => {
    fetchActivities();
  }, []);

  const fetchActivities = async () => {
    try {
      const response = await axios.get(`${BACKEND_URL}/api/activities`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setActivities(response.data);
    } catch (error) {
      toast.error("Failed to load activities");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(
        `${BACKEND_URL}/api/activities`,
        {
          ...formData,
          duration: parseInt(formData.duration),
          caloriesBurned: parseInt(formData.caloriesBurned),
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      toast.success("Activity logged successfully!");
      setFormData({ activityType: "", duration: "", caloriesBurned: "" });
      setOpen(false);
      fetchActivities();
    } catch (error) {
      toast.error("Failed to log activity");
    }
  };

  const deleteActivity = async (id) => {
    try {
      await axios.delete(`${BACKEND_URL}/api/activities/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      toast.success("Activity deleted");
      fetchActivities();
    } catch (error) {
      toast.error("Failed to delete activity");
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

      <div data-testid="activity-tracker-page" className="max-w-7xl mx-auto px-6 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center justify-between mb-12">
            <div>
              <h1 className="text-4xl md:text-6xl font-black tracking-tighter uppercase text-primary mb-2">
                ACTIVITY TRACKER
              </h1>
              <p className="text-muted-foreground">Log your workouts and track your progress.</p>
            </div>
            <Dialog open={open} onOpenChange={setOpen}>
              <DialogTrigger asChild>
                <Button
                  data-testid="log-activity-btn"
                  className="bg-primary text-primary-foreground hover:bg-primary/90 uppercase font-bold flex items-center gap-2"
                >
                  <Plus className="w-5 h-5" />
                  LOG ACTIVITY
                </Button>
              </DialogTrigger>
              <DialogContent className="bg-card border-border">
                <DialogHeader>
                  <DialogTitle className="text-2xl font-bold uppercase text-primary">LOG NEW ACTIVITY</DialogTitle>
                </DialogHeader>
                <form onSubmit={handleSubmit} className="space-y-6 mt-4">
                  <div>
                    <Label className="text-xs font-bold tracking-[0.2em] uppercase text-muted-foreground">
                      ACTIVITY TYPE
                    </Label>
                    <Input
                      data-testid="activity-type-input"
                      value={formData.activityType}
                      onChange={(e) => setFormData({ ...formData, activityType: e.target.value })}
                      placeholder="e.g., Running, Gym, Yoga"
                      className="mt-2 bg-muted border-transparent focus:border-primary h-12"
                      required
                    />
                  </div>
                  <div>
                    <Label className="text-xs font-bold tracking-[0.2em] uppercase text-muted-foreground">
                      DURATION (MINUTES)
                    </Label>
                    <Input
                      data-testid="activity-duration-input"
                      type="number"
                      value={formData.duration}
                      onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                      className="mt-2 bg-muted border-transparent focus:border-primary h-12"
                      required
                    />
                  </div>
                  <div>
                    <Label className="text-xs font-bold tracking-[0.2em] uppercase text-muted-foreground">
                      CALORIES BURNED
                    </Label>
                    <Input
                      data-testid="activity-calories-input"
                      type="number"
                      value={formData.caloriesBurned}
                      onChange={(e) => setFormData({ ...formData, caloriesBurned: e.target.value })}
                      className="mt-2 bg-muted border-transparent focus:border-primary h-12"
                      required
                    />
                  </div>
                  <Button
                    data-testid="save-activity-btn"
                    type="submit"
                    className="w-full bg-primary text-primary-foreground hover:bg-primary/90 uppercase font-bold h-12"
                  >
                    SAVE ACTIVITY
                  </Button>
                </form>
              </DialogContent>
            </Dialog>
          </div>

          {activities.length === 0 ? (
            <div className="bg-card border border-border/20 p-12 text-center">
              <h2 className="text-2xl font-bold mb-4">No Activities Yet</h2>
              <p className="text-muted-foreground mb-6">Start logging your workouts to track your progress.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {activities.map((activity) => (
                <motion.div
                  key={activity.id}
                  className="bg-card border border-border/20 p-6 hover:border-primary/50 transition-colors relative"
                  whileHover={{ y: -4 }}
                >
                  <button
                    onClick={() => deleteActivity(activity.id)}
                    className="absolute top-4 right-4 text-error hover:text-error/80"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                  <h3 className="text-xl font-bold uppercase mb-2 text-primary">
                    {activity.activityType}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    {new Date(activity.activityDate).toLocaleDateString()}
                  </p>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Duration:</span>
                      <span className="font-bold">{activity.duration} min</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Calories:</span>
                      <span className="font-bold">{activity.caloriesBurned || 0} cal</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}