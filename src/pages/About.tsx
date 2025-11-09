import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Brain, Target, TrendingUp, Zap, Users, BookOpen } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";

const About = () => {
  const { user } = useAuth();
  
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-background">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="text-xl font-bold text-foreground">
              Career Predictor
            </Link>
            <div className="flex items-center gap-4">
              <nav className="flex gap-4">
                <Link to="/" className="text-sm font-medium text-muted-foreground hover:text-foreground">
                  Home
                </Link>
                <Link to="/assessment" className="text-sm font-medium text-muted-foreground hover:text-foreground">
                  Assessment
                </Link>
              </nav>
              {user && (
                <Button asChild variant="outline" size="sm">
                  <Link to="/">My Dashboard</Link>
                </Button>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl text-center">
            <h1 className="mb-6 text-4xl font-bold tracking-tight text-foreground sm:text-5xl animate-fade-in">
              How Our AI Career Predictor Works
            </h1>
            <p className="mb-10 text-lg text-muted-foreground md:text-xl animate-fade-in" style={{ animationDelay: "100ms" }}>
              Discover the science behind our personalized career recommendations
            </p>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-5xl">
            <div className="mb-12 text-center">
              <h2 className="mb-4 text-3xl font-bold text-foreground">Our Process</h2>
              <p className="text-lg text-muted-foreground">
                Three simple steps to unlock your career potential
              </p>
            </div>

            <div className="grid gap-12 md:grid-cols-3">
              {/* Step 1 */}
              <div className="text-center animate-fade-in" style={{ animationDelay: "200ms" }}>
                <div className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <span className="text-2xl font-bold">1</span>
                </div>
                <h3 className="mb-3 text-xl font-semibold">Assessment</h3>
                <p className="text-muted-foreground">
                  Complete our comprehensive evaluation covering your skills, interests, personality, and goals.
                </p>
              </div>

              {/* Step 2 */}
              <div className="text-center animate-fade-in" style={{ animationDelay: "300ms" }}>
                <div className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <span className="text-2xl font-bold">2</span>
                </div>
                <h3 className="mb-3 text-xl font-semibold">AI Analysis</h3>
                <p className="text-muted-foreground">
                  Our advanced algorithms process your data against thousands of career profiles.
                </p>
              </div>

              {/* Step 3 */}
              <div className="text-center animate-fade-in" style={{ animationDelay: "400ms" }}>
                <div className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <span className="text-2xl font-bold">3</span>
                </div>
                <h3 className="mb-3 text-xl font-semibold">Results</h3>
                <p className="text-muted-foreground">
                  Receive personalized career matches with actionable next steps.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* AI Technology Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-5xl">
            <div className="mb-12 text-center">
              <h2 className="mb-4 text-3xl font-bold text-foreground">AI Technology</h2>
              <p className="text-lg text-muted-foreground">
                Powered by cutting-edge machine learning algorithms
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-2">
              {/* AI Explanation */}
              <div>
                <h3 className="mb-4 text-2xl font-semibold">Machine Learning Models</h3>
                <p className="mb-4 text-muted-foreground">
                  Our system uses advanced neural networks trained on millions of data points from career outcomes, 
                  skill requirements, and professional satisfaction metrics.
                </p>
                <p className="mb-6 text-muted-foreground">
                  We continuously refine our models based on user feedback and evolving job market trends to ensure 
                  the most accurate and relevant career recommendations.
                </p>
                
                <div className="space-y-4">
                  <div className="flex items-start">
                    <Zap className="mr-3 mt-1 h-5 w-5 text-primary" />
                    <div>
                      <h4 className="font-medium">Real-time Analysis</h4>
                      <p className="text-sm text-muted-foreground">Instant processing of your unique profile</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <Users className="mr-3 mt-1 h-5 w-5 text-primary" />
                    <div>
                      <h4 className="font-medium">Community Insights</h4>
                      <p className="text-sm text-muted-foreground">Data from thousands of successful career transitions</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <BookOpen className="mr-3 mt-1 h-5 w-5 text-primary" />
                    <div>
                      <h4 className="font-medium">Continuous Learning</h4>
                      <p className="text-sm text-muted-foreground">Models improve with each interaction</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Features Grid */}
              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-xl border bg-card p-6 shadow-sm">
                  <Brain className="mb-3 h-8 w-8 text-primary" />
                  <h4 className="mb-2 font-semibold">Natural Language Processing</h4>
                  <p className="text-sm text-muted-foreground">Understanding nuanced career descriptions</p>
                </div>
                <div className="rounded-xl border bg-card p-6 shadow-sm">
                  <Target className="mb-3 h-8 w-8 text-primary" />
                  <h4 className="mb-2 font-semibold">Pattern Recognition</h4>
                  <p className="text-sm text-muted-foreground">Identifying career success patterns</p>
                </div>
                <div className="rounded-xl border bg-card p-6 shadow-sm">
                  <TrendingUp className="mb-3 h-8 w-8 text-primary" />
                  <h4 className="mb-2 font-semibold">Market Analysis</h4>
                  <p className="text-sm text-muted-foreground">Real-time job market insights</p>
                </div>
                <div className="rounded-xl border bg-card p-6 shadow-sm">
                  <Zap className="mb-3 h-8 w-8 text-primary" />
                  <h4 className="mb-2 font-semibold">Predictive Modeling</h4>
                  <p className="text-sm text-muted-foreground">Forecasting career satisfaction</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl rounded-3xl border bg-gradient-primary p-8 text-center shadow-xl md:p-12">
            <h2 className="mb-4 text-3xl font-bold text-white md:text-4xl">
              Ready to Discover Your Future?
            </h2>
            <p className="mb-8 text-lg text-white/90">
              Take our comprehensive assessment and unlock your career potential
            </p>
            <Button asChild size="lg" variant="secondary" className="shadow-lg">
              <Link to="/assessment">
                Start Your Assessment
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;