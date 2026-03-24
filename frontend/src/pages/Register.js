import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;

export default function Register({ setToken, setUser }) {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    fullName: "",
  });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await axios.post(`${BACKEND_URL}/api/auth/register`, formData);
      setToken(response.data.token);
      setUser(response.data);
      toast.success("Registration successful!");
      navigate("/profile-setup");
    } catch (error) {
      toast.error(error.response?.data || "Registration failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-6 relative overflow-hidden">
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: 'url("https://images.pexels.com/photos/136404/pexels-photo-136404.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-black/80" />
      </div>

      <motion.div
        data-testid="register-form"
        className="relative z-10 w-full max-w-md bg-card border border-border/20 p-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-4xl md:text-5xl font-black tracking-tighter uppercase text-primary mb-2">
          SIGN UP
        </h1>
        <p className="text-muted-foreground mb-8">Start your fitness journey today.</p>

        <form onSubmit={handleRegister} className="space-y-6">
          <div>
            <Label htmlFor="fullName" className="text-xs font-bold tracking-[0.2em] uppercase text-muted-foreground">
              FULL NAME
            </Label>
            <Input
              data-testid="register-fullname-input"
              id="fullName"
              name="fullName"
              type="text"
              value={formData.fullName}
              onChange={handleChange}
              className="mt-2 bg-muted border-transparent focus:border-primary focus:ring-1 focus:ring-primary h-12"
              required
            />
          </div>

          <div>
            <Label htmlFor="email" className="text-xs font-bold tracking-[0.2em] uppercase text-muted-foreground">
              EMAIL
            </Label>
            <Input
              data-testid="register-email-input"
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              className="mt-2 bg-muted border-transparent focus:border-primary focus:ring-1 focus:ring-primary h-12"
              required
            />
          </div>

          <div>
            <Label htmlFor="password" className="text-xs font-bold tracking-[0.2em] uppercase text-muted-foreground">
              PASSWORD
            </Label>
            <Input
              data-testid="register-password-input"
              id="password"
              name="password"
              type="password"
              value={formData.password}
              onChange={handleChange}
              className="mt-2 bg-muted border-transparent focus:border-primary focus:ring-1 focus:ring-primary h-12"
              required
            />
          </div>

          <Button
            data-testid="register-submit-btn"
            type="submit"
            className="w-full bg-primary text-primary-foreground hover:bg-primary/90 uppercase font-bold tracking-widest h-12"
            disabled={loading}
          >
            {loading ? "CREATING ACCOUNT..." : "SIGN UP"}
          </Button>
        </form>

        <p className="mt-6 text-center text-muted-foreground">
          Already have an account?{" "}
          <Link to="/login" className="text-primary hover:underline font-bold">
            Login
          </Link>
        </p>
      </motion.div>
    </div>
  );
}