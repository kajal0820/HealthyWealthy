
import { Link, useLocation } from "react-router-dom";
import { LogOut, Home, Activity, TrendingUp, Sparkles, CheckSquare, BarChart3 } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Navbar({ user, onLogout }) {
  const location = useLocation();

  const navItems = [
    { path: "/dashboard", label: "DASHBOARD", icon: <Home className="w-4 h-4" /> },
    { path: "/todays-tasks", label: "TODAY", icon: <CheckSquare className="w-4 h-4" /> },
    { path: "/recommendations", label: "AI PLANS", icon: <Sparkles className="w-4 h-4" /> },
    { path: "/activities", label: "ACTIVITIES", icon: <Activity className="w-4 h-4" /> },
    { path: "/daily-report", label: "REPORTS", icon: <BarChart3 className="w-4 h-4" /> },
    { path: "/progress", label: "PROGRESS", icon: <TrendingUp className="w-4 h-4" /> },
  ];

  return (
    <nav className="bg-card border-b border-border/20 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link to="/dashboard">
            <h1 className="text-xl md:text-2xl font-black tracking-tighter uppercase text-primary">
              HEALTHY WEALTHY
            </h1>
          </Link>

          <div className="hidden lg:flex items-center gap-4">
            {navItems.map((item) => (
              <Link key={item.path} to={item.path}>
                <button
                  className={`flex items-center gap-2 text-xs font-bold tracking-widest uppercase transition-colors px-3 py-2 ${
                    location.pathname === item.path
                      ? "text-primary bg-primary/10"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {item.icon}
                  {item.label}
                </button>
              </Link>
            ))}
          </div>

          <Button
            data-testid="logout-btn"
            onClick={onLogout}
            variant="outline"
            className="border-primary text-primary hover:bg-primary/10 uppercase font-bold flex items-center gap-2"
          >
            <LogOut className="w-4 h-4" />
            <span className="hidden md:inline">LOGOUT</span>
          </Button>
        </div>

        {/* Mobile Navigation */}
        <div className="lg:hidden flex gap-2 mt-4 overflow-x-auto pb-2">
          {navItems.map((item) => (
            <Link key={item.path} to={item.path}>
              <button
                className={`flex items-center gap-2 text-xs font-bold tracking-widest uppercase transition-colors px-3 py-2 whitespace-nowrap ${
                  location.pathname === item.path
                    ? "text-primary bg-primary/10"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {item.icon}
                {item.label}
              </button>
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}