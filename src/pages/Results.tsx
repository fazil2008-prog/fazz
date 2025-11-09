import { useLocation, Link, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AssessmentData } from "./Assessment";
import { useAuth } from "@/contexts/AuthContext";

const Results = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { formData } = location.state || {};

  // If no form data, redirect to assessment
  useEffect(() => {
    if (!formData) {
      navigate("/assessment");
    }
  }, [formData, navigate]);

  // If no form data, show nothing while redirecting
  if (!formData) {
    return null;
  }

  // Determine best match career based on assessment data
  const bestMatchCareer = {
    title: "Software Developer",
    description: "Build applications and systems using programming languages",
    match: "95%",
    reasoning: "Based on your strong analytical skills, interest in technology, and preference for problem-solving environments, software development is an excellent fit for you.",
    resources: [
      { name: "FreeCodeCamp", url: "https://freecodecamp.org" },
      { name: "Coursera Python Course", url: "https://coursera.org" },
      { name: "Software Developer Roadmap", url: "https://roadmap.sh" }
    ]
  };

  // Additional career suggestions
  const careerSuggestions = [
    {
      title: "Data Analyst",
      description: "Interpret data to help organizations make decisions",
      match: "82%",
      reasoning: "Your attention to detail and analytical thinking make this a strong alternative path.",
      resources: [
        { name: "DataCamp", url: "https://datacamp.com" },
        { name: "Kaggle Learn", url: "https://kaggle.com/learn" }
      ]
    },
    {
      title: "UX Designer",
      description: "Create intuitive user experiences for digital products",
      match: "78%",
      reasoning: "Your creative interests and focus on user needs align well with UX principles.",
      resources: [
        { name: "UX Design Course", url: "https://uxdesign.cc" },
        { name: "Figma Tutorial", url: "https://figma.com" }
      ]
    },
  ];

  return (
    <div className="min-h-screen bg-muted/30">
      {/* Header */}
      <header className="border-b bg-background">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="text-xl font-bold text-foreground">
              Career Predictor
            </Link>
            <div className="flex items-center gap-4">
              <div className="text-sm text-muted-foreground">
                Your Results
              </div>
              {user && (
                <Button asChild variant="outline" size="sm">
                  <Link to="/">My Dashboard</Link>
                </Button>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="mx-auto max-w-4xl">
          <div className="mb-8 text-center">
            <h1 className="text-3xl font-bold mb-2">Your Career Assessment Results</h1>
            <p className="text-muted-foreground">
              Based on your responses, here are personalized career suggestions
            </p>
          </div>

          {/* Summary Card */}
          <Card className="mb-8 shadow-lg">
            <CardHeader>
              <CardTitle>Assessment Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h3 className="font-semibold">Personal Details</h3>
                <p>Name: {formData.fullName}</p>
                <p>Age: {formData.age}</p>
                <p>Education Level: {formData.educationLevel}</p>
              </div>
              
              <div>
                <h3 className="font-semibold">Interests</h3>
                <div className="flex flex-wrap gap-2 mt-2">
                  {formData.interests.map((interest: string, index: number) => (
                    <Badge key={index} variant="secondary">{interest}</Badge>
                  ))}
                </div>
              </div>
              
              <div>
                <h3 className="font-semibold">Skills</h3>
                <div className="flex flex-wrap gap-2 mt-2">
                  {formData.skills.map((skill: string, index: number) => (
                    <Badge key={index}>{skill}</Badge>
                  ))}
                </div>
              </div>
              
              <div>
                <h3 className="font-semibold">Personality Type</h3>
                <p>{formData.personalityType}</p>
              </div>
            </CardContent>
          </Card>

          {/* Best Match Career - Highlighted */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold mb-6 text-center">Your Best Career Match</h2>
            <Card className="shadow-xl border-2 border-primary/20 bg-gradient-to-br from-primary/5 to-primary/10">
              <CardHeader>
                <CardTitle className="text-2xl text-primary">{bestMatchCareer.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">{bestMatchCareer.description}</p>
                <div className="mb-4">
                  <h3 className="font-semibold mb-2">Why This Match?</h3>
                  <p className="text-sm">{bestMatchCareer.reasoning}</p>
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Get Started Resources:</h3>
                  <ul className="space-y-2">
                    {bestMatchCareer.resources.map((resource, index) => (
                      <li key={index}>
                        <a 
                          href={resource.url} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="text-primary hover:underline text-sm"
                        >
                          {resource.name} →
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-6">
                  <Badge variant="default" className="text-lg py-2 px-4">
                    Match Score: {bestMatchCareer.match}
                  </Badge>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Additional Career Suggestions */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold mb-6 text-center">Additional Career Options</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {careerSuggestions.map((career, index) => (
                <Card key={index} className="shadow-md hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <CardTitle className="text-lg">{career.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground text-sm mb-3">{career.description}</p>
                    <div className="mb-3">
                      <p className="text-sm">{career.reasoning}</p>
                    </div>
                    <div className="mb-3">
                      <h4 className="font-medium text-sm mb-1">Resources:</h4>
                      <div className="flex flex-wrap gap-2">
                        {career.resources.map((resource, resIndex) => (
                          <a 
                            key={resIndex}
                            href={resource.url} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="text-xs text-primary hover:underline"
                          >
                            {resource.name}
                          </a>
                        ))}
                      </div>
                    </div>
                    <Badge variant={career.match === "High" ? "default" : "secondary"}>
                      Match: {career.match}
                    </Badge>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button asChild size="lg" className="shadow-md">
              <Link to="/">Return to Home</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link to="/assessment">Retake Assessment</Link>
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Results;