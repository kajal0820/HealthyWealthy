import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;

export default function Login({ setToken, setUser }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await axios.post(`${BACKEND_URL}/api/auth/login`, {
        email,
        password,
      });

      setToken(response.data.token);
      setUser(response.data);
      toast.success("Login successful!");
      navigate("/dashboard");
    } catch (error) {
      toast.error(error.response?.data || "Login failed. Please check your credentials.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-6 relative overflow-hidden">
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: 'url("https://images.unsplash.com/photo-1740895307943-7878df384db1?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1NzZ8MHwxfHNlYXJjaHw0fHxmaXRuZXNzJTIwZ3ltJTIwd29ya291dCUyMGRhcmslMjBhZXN0aGV0aWMlMjBuZW9ufGVufDB8fHx8MTc3NDI4MTM1N3ww&ixlib=rb-4.1.0&q=85")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-black/80" />
      </div>

      <motion.div
        data-testid="login-form"
        className="relative z-10 w-full max-w-md bg-card border border-border/20 p-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-4xl md:text-5xl font-black tracking-tighter uppercase text-primary mb-2">
          LOGIN
        </h1>
        <p className="text-muted-foreground mb-8">Welcome back. Let's get moving.</p>

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <Label htmlFor="email" className="text-xs font-bold tracking-[0.2em] uppercase text-muted-foreground">
              EMAIL
            </Label>
            <Input
              data-testid="login-email-input"
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-2 bg-muted border-transparent focus:border-primary focus:ring-1 focus:ring-primary h-12"
              required
            />
          </div>

          <div>
            <Label htmlFor="password" className="text-xs font-bold tracking-[0.2em] uppercase text-muted-foreground">
              PASSWORD
            </Label>
            <Input
              data-testid="login-password-input"
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-2 bg-muted border-transparent focus:border-primary focus:ring-1 focus:ring-primary h-12"
              required
            />
          </div>

          <Button
            data-testid="login-submit-btn"
            type="submit"
            className="w-full bg-primary text-primary-foreground hover:bg-primary/90 uppercase font-bold tracking-widest h-12"
            disabled={loading}
          >
            {loading ? "LOGGING IN..." : "LOGIN"}
          </Button>
        </form>

        <p className="mt-6 text-center text-muted-foreground">
          Don't have an account?{" "}
          <Link to="/register" className="text-primary hover:underline font-bold">
            Sign up
          </Link>
        </p>
      </motion.div>
    </div>
  );
}