import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;

export default function ProfileSetup({ token }) {
  const [formData, setFormData] = useState({
    age: "",
    weight: "",
    fitnessGoal: "",
    lifestyle: "",
    preferredWorkoutTime: "",
  });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSelectChange = (name, value) => {
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await axios.put(
        `${BACKEND_URL}/api/users/profile`,
        {
          ...formData,
          age: parseInt(formData.age),
          weight: parseFloat(formData.weight),
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      toast.success("Profile updated successfully!");
      navigate("/dashboard");
    } catch (error) {
      toast.error(error.response?.data || "Failed to update profile.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-6 py-12">
      <motion.div
        data-testid="profile-setup-form"
        className="w-full max-w-2xl bg-card border border-border/20 p-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-4xl md:text-5xl font-black tracking-tighter uppercase text-primary mb-2">
          COMPLETE YOUR PROFILE
        </h1>
        <p className="text-muted-foreground mb-8">Tell us about yourself to get personalized recommendations.</p>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <Label htmlFor="age" className="text-xs font-bold tracking-[0.2em] uppercase text-muted-foreground">
                AGE
              </Label>
              <Input
                data-testid="profile-age-input"
                id="age"
                name="age"
                type="number"
                value={formData.age}
                onChange={handleChange}
                className="mt-2 bg-muted border-transparent focus:border-primary focus:ring-1 focus:ring-primary h-12"
                required
              />
            </div>

            <div>
              <Label htmlFor="weight" className="text-xs font-bold tracking-[0.2em] uppercase text-muted-foreground">
                WEIGHT (KG)
              </Label>
              <Input
                data-testid="profile-weight-input"
                id="weight"
                name="weight"
                type="number"
                step="0.1"
                value={formData.weight}
                onChange={handleChange}
                className="mt-2 bg-muted border-transparent focus:border-primary focus:ring-1 focus:ring-primary h-12"
                required
              />
            </div>
          </div>

          <div>
            <Label className="text-xs font-bold tracking-[0.2em] uppercase text-muted-foreground">
              FITNESS GOAL
            </Label>
            <Select
              onValueChange={(value) => handleSelectChange("fitnessGoal", value)}
              required
            >
              <SelectTrigger data-testid="profile-goal-select" className="mt-2 bg-muted border-transparent focus:border-primary h-12">
                <SelectValue placeholder="Select your goal" />
              </SelectTrigger>
              <SelectContent className="bg-card border-border">
                <SelectItem value="MAINTAIN">Maintain Physique</SelectItem>
                <SelectItem value="GAIN_WEIGHT">Gain Weight</SelectItem>
                <SelectItem value="LOSE_WEIGHT">Lose Weight</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="lifestyle" className="text-xs font-bold tracking-[0.2em] uppercase text-muted-foreground">
              LIFESTYLE
            </Label>
            <Input
              data-testid="profile-lifestyle-input"
              id="lifestyle"
              name="lifestyle"
              type="text"
              placeholder="e.g., Sedentary, Active, Very Active"
              value={formData.lifestyle}
              onChange={handleChange}
              className="mt-2 bg-muted border-transparent focus:border-primary focus:ring-1 focus:ring-primary h-12"
              required
            />
          </div>

          <div>
            <Label className="text-xs font-bold tracking-[0.2em] uppercase text-muted-foreground">
              PREFERRED WORKOUT TIME
            </Label>
            <Select
              onValueChange={(value) => handleSelectChange("preferredWorkoutTime", value)}
              required
            >
              <SelectTrigger data-testid="profile-workout-time-select" className="mt-2 bg-muted border-transparent focus:border-primary h-12">
                <SelectValue placeholder="Select workout time" />
              </SelectTrigger>
              <SelectContent className="bg-card border-border">
                <SelectItem value="MORNING">Morning</SelectItem>
                <SelectItem value="EVENING">Evening</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Button
            data-testid="profile-submit-btn"
            type="submit"
            className="w-full bg-primary text-primary-foreground hover:bg-primary/90 uppercase font-bold tracking-widest h-12"
            disabled={loading}
          >
            {loading ? "SAVING..." : "COMPLETE SETUP"}
          </Button>
        </form>
      </motion.div>
    </div>
  );
}