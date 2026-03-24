import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Dumbbell, TrendingUp, Apple, Activity } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Hero Section */}
      <motion.section 
        className="h-screen flex items-center justify-center relative overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <div 
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: 'url("https://images.unsplash.com/photo-1770513649465-2c60c8039806?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1NzZ8MHwxfHNlYXJjaHwzfHxmaXRuZXNzJTIwZ3ltJTIwd29ya291dCUyMGRhcmslMjBhZXN0aGV0aWMlMjBuZW9ufGVufDB8fHx8MTc3NDI4MTM1N3ww&ixlib=rb-4.1.0&q=85")',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          <div className="absolute inset-0 bg-black/70" />
        </div>
        
        <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            <h1 className="text-6xl md:text-8xl font-black tracking-tighter uppercase text-primary text-glow mb-6">
              HEALTHY WEALTHY
            </h1>
            <p className="text-lg md:text-2xl text-muted-foreground font-medium mb-8 max-w-2xl mx-auto">
              AI-powered fitness tracking system. Get personalized workout and diet recommendations tailored to your goals.
            </p>
            <div className="flex gap-4 justify-center">
              <Link to="/register">
                <Button 
                  data-testid="get-started-btn"
                  className="bg-primary text-primary-foreground hover:bg-primary/90 uppercase font-bold tracking-widest px-8 py-6 text-lg transition-all hover:scale-105"
                >
                  GET STARTED
                </Button>
              </Link>
              <Link to="/login">
                <Button 
                  data-testid="login-btn"
                  variant="outline" 
                  className="border-primary text-primary hover:bg-primary/10 uppercase font-bold tracking-widest px-8 py-6 text-lg"
                >
                  LOGIN
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* Features Section */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.h2 
            className="text-4xl md:text-5xl font-bold tracking-tight uppercase text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            DOMINATE YOUR FITNESS GOALS
          </motion.h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: <Dumbbell className="w-12 h-12" />,
                title: "AI Workout Plans",
                description: "Get personalized workout routines powered by Gemini AI based on your goals and lifestyle.",
                image: "https://images.unsplash.com/photo-1712992031203-45538d32ab43?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1NzZ8MHwxfHNlYXJjaHwxfHxmaXRuZXNzJTIwZ3ltJTIwd29ya291dCUyMGRhcmslMjBhZXN0aGV0aWMlMjBuZW9ufGVufDB8fHx8MTc3NDI4MTM1N3ww&ixlib=rb-4.1.0&q=85"
              },
              {
                icon: <Apple className="w-12 h-12" />,
                title: "Custom Diet Plans",
                description: "Receive tailored nutrition plans to fuel your body and achieve your target weight.",
                image: "https://images.pexels.com/photos/1192031/pexels-photo-1192031.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
              },
              {
                icon: <Activity className="w-12 h-12" />,
                title: "Track Progress",
                description: "Monitor your daily activities and watch your fitness journey transform in real-time.",
                image: "https://images.pexels.com/photos/5961806/pexels-photo-5961806.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
              },
            ].map((feature, index) => (
              <motion.div
                key={index}
                className="bg-card border border-border/20 relative overflow-hidden group hover:border-primary/50 transition-all duration-500 p-6"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -4 }}
              >
                <div 
                  className="absolute inset-0 opacity-20 transition-opacity group-hover:opacity-30"
                  style={{
                    backgroundImage: `url("${feature.image}")`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                  }}
                />
                <div className="relative z-10">
                  <div className="text-primary mb-4">{feature.icon}</div>
                  <h3 className="text-2xl md:text-3xl font-bold tracking-tight mb-3 uppercase">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}