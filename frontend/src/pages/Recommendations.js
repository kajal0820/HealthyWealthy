import { useState, useEffect } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { Sparkles, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import { toast } from "sonner";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;

export default function Recommendations({ token, user, onLogout }) {
  const [recommendations, setRecommendations] = useState([]);
  const [selectedRec, setSelectedRec] = useState(null);
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);

  useEffect(() => {
    fetchRecommendations();
  }, []);

  const fetchRecommendations = async () => {
    try {
      const response = await axios.get(`${BACKEND_URL}/api/recommendations`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setRecommendations(response.data);
      if (response.data.length > 0) {
        setSelectedRec(response.data[0]);
      }
    } catch (error) {
      toast.error("Failed to load recommendations");
    } finally {
      setLoading(false);
    }
  };

  const generateNew = async () => {
    setGenerating(true);
    try {
      toast.info("Generating your personalized plan...");
      const response = await axios.post(
  `${BACKEND_URL}/api/recommendations/generate`,
  null,  // Or omit entirely
  {
    headers: { Authorization: `Bearer ${token}` },
  }
);
      setRecommendations([response.data, ...recommendations]);
      setSelectedRec(response.data);
      toast.success("New recommendations generated!");
    } catch (error) {
      toast.error(error.response?.data || "Failed to generate recommendations");
    } finally {
      setGenerating(false);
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

      <div data-testid="recommendations-page" className="max-w-7xl mx-auto px-6 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center justify-between mb-12">
            <div>
              <h1 className="text-4xl md:text-6xl font-black tracking-tighter uppercase text-primary mb-2">
                AI RECOMMENDATIONS
              </h1>
              <p className="text-muted-foreground">Your personalized workout and diet plans.</p>
            </div>
            <Button
              data-testid="generate-new-rec-btn"
              onClick={generateNew}
              disabled={generating}
              className="bg-primary text-primary-foreground hover:bg-primary/90 uppercase font-bold flex items-center gap-2"
            >
              <Sparkles className="w-5 h-5" />
              {generating ? "GENERATING..." : "GENERATE NEW"}
            </Button>
          </div>

          {recommendations.length === 0 ? (
            <div className="bg-card border border-border/20 p-12 text-center">
              <Sparkles className="w-16 h-16 text-primary mx-auto mb-4" />
              <h2 className="text-2xl font-bold mb-4">No Recommendations Yet</h2>
              <p className="text-muted-foreground mb-6">
                Generate your first AI-powered workout and diet plan.
              </p>
              <Button
                onClick={generateNew}
                disabled={generating}
                className="bg-primary text-primary-foreground hover:bg-primary/90 uppercase font-bold"
              >
                {generating ? "GENERATING..." : "GENERATE PLAN"}
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
              {/* History Sidebar */}
              <div className="lg:col-span-1 space-y-4">
                <h3 className="text-lg font-bold uppercase text-muted-foreground mb-4">HISTORY</h3>
                {recommendations.map((rec, index) => (
                  <button
                    key={rec.id}
                    onClick={() => setSelectedRec(rec)}
                    className={`w-full text-left p-4 border transition-colors ${
                      selectedRec?.id === rec.id
                        ? "bg-primary/10 border-primary"
                        : "bg-card border-border/20 hover:border-primary/50"
                    }`}
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <Calendar className="w-4 h-4 text-primary" />
                      <span className="text-xs font-bold text-muted-foreground">
                        {new Date(rec.generatedAt).toLocaleDateString()}
                      </span>
                    </div>
                    <p className="text-sm font-bold uppercase">
                      {rec.recommendationType === "FULL_PLAN" ? "Complete Plan" : rec.recommendationType}
                    </p>
                  </button>
                ))}
              </div>

              {/* Main Content */}
              <div className="lg:col-span-3 space-y-8">
                {selectedRec && (
                  <>
                    {/* Workout Plan */}
                    <div className="bg-card border border-border/20 p-8">
                      <h2 className="text-2xl md:text-3xl font-bold tracking-tight uppercase mb-6">
                        WORKOUT ROUTINE
                      </h2>
                      <div className="prose prose-invert max-w-none">
                        <pre className="whitespace-pre-wrap text-muted-foreground bg-muted/50 p-6 rounded">
                          {selectedRec.workoutRoutine}
                        </pre>
                      </div>
                    </div>

                    {/* Diet Plan */}
                    <div className="bg-card border border-border/20 p-8">
                      <h2 className="text-2xl md:text-3xl font-bold tracking-tight uppercase mb-6">
                        DIET PLAN
                      </h2>
                      <div className="prose prose-invert max-w-none">
                        <pre className="whitespace-pre-wrap text-muted-foreground bg-muted/50 p-6 rounded">
                          {selectedRec.aiResponse}
                        </pre>
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}