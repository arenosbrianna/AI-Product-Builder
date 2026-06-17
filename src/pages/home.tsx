import { useState, useRef, useEffect } from "react";
import { Link, useLocation, useSearch } from "wouter";
import { useGetCareerSuggestions, useSaveAnalysis } from "@workspace/api-client-react";
import {
  LucideArrowRight,
  LucideSparkles,
  LucideBriefcase,
  LucideGraduationCap,
  LucideWand2,
  LucideCheckCircle2,
  LucideX,
  LucideCompass,
  LucideBook,
  LucideCode,
  LucideTrophy,
  LucideTarget,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import ReactMarkdown from "react-markdown";

const PHASES = [
  {
    name: "Foundations",
    weeks: "1-4",
    icon: LucideBook,
    color: "from-blue-500 to-blue-600",
    skills: ["Industry fundamentals", "Core concepts", "Basic tools", "Best practices"],
    hours: "8-10/week",
  },
  {
    name: "Core Skills",
    weeks: "5-8",
    icon: LucideCode,
    color: "from-purple-500 to-purple-600",
    skills: ["Advanced tools", "Real workflows", "Problem solving", "Challenges"],
    hours: "10-12/week",
  },
  {
    name: "Specialization",
    weeks: "9-16",
    icon: LucideTrophy,
    color: "from-orange-500 to-orange-600",
    skills: ["Advanced expertise", "Expert level tools", "Emerging trends", "Networking"],
    hours: "12-15/week",
  },
  {
    name: "Launch",
    weeks: "17-26",
    icon: LucideTarget,
    color: "from-green-500 to-green-600",
    skills: ["Polish portfolio", "Interview prep", "Networking", "Job search"],
    hours: "10-15/week",
  },
];

interface VisualRoadmapProps {
  result: string;
}

function VisualRoadmap({ result }: VisualRoadmapProps) {
  try {
    const data = JSON.parse(result);
    if (data.type !== "visual_roadmap") {
      return <div className="text-muted-foreground">{result}</div>;
    }

    return (
      <div className="space-y-8">
        {/* Current Status */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="border-primary/20 bg-primary/5">
            <CardContent className="p-4">
              <p className="text-xs text-muted-foreground mb-1 font-semibold uppercase">Goal</p>
              <p className="text-lg font-bold text-foreground">{data.career}</p>
            </CardContent>
          </Card>
          <Card className="border-secondary/20 bg-secondary/5">
            <CardContent className="p-4">
              <p className="text-xs text-muted-foreground mb-1 font-semibold uppercase">Current Skills</p>
              <p className="text-sm font-medium text-foreground">{data.currentSkills}</p>
            </CardContent>
          </Card>
          <Card className="border-accent/20 bg-accent/5">
            <CardContent className="p-4">
              <p className="text-xs text-muted-foreground mb-1 font-semibold uppercase">Education</p>
              <p className="text-sm font-medium text-foreground">{data.educationLevel}</p>
            </CardContent>
          </Card>
        </div>

        {/* Timeline */}
        <div className="space-y-4">
          <h3 className="text-lg font-bold">Your 6-Month Learning Path</h3>
          <div className="space-y-3">
            {PHASES.map((phase, index) => {
              const PhaseIcon = phase.icon;
              return (
                <div key={index} className="flex gap-4">
                  {/* Left timeline */}
                  <div className="flex flex-col items-center">
                    <div className={`h-12 w-12 rounded-full bg-gradient-to-br ${phase.color} text-white flex items-center justify-center shadow-md`}>
                      <PhaseIcon className="h-6 w-6" />
                    </div>
                    {index < PHASES.length - 1 && (
                      <div className="w-1 h-16 bg-gradient-to-b from-primary/40 to-muted mt-2 mb-2" />
                    )}
                  </div>

                  {/* Content */}
                  <div className="flex-1 pb-4">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h4 className="font-bold text-foreground">{phase.name}</h4>
                        <p className="text-xs text-muted-foreground">Weeks {phase.weeks} • {phase.hours}</p>
                      </div>
                      <Badge variant="secondary" className="ml-2">{phase.weeks}</Badge>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2 mt-3">
                      {phase.skills.map((skill, i) => (
                        <div key={i} className="flex items-center gap-2 text-sm">
                          <div className="h-2 w-2 rounded-full bg-primary" />
                          <span className="text-muted-foreground">{skill}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Milestones */}
        <div className="space-y-4">
          <h3 className="text-lg font-bold">Key Milestones</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {[
              { week: "Week 4", milestone: "Understand Basics", icon: "📚" },
              { week: "Week 8", milestone: "Build First Project", icon: "🛠️" },
              { week: "Week 16", milestone: "Polish Portfolio", icon: "✨" },
              { week: "Week 26", milestone: "Land Position", icon: "🚀" },
            ].map((m, i) => (
              <Card key={i} className="border-border/50">
                <CardContent className="p-4">
                  <p className="text-2xl mb-2">{m.icon}</p>
                  <p className="text-xs text-muted-foreground font-semibold">{m.week}</p>
                  <p className="font-medium text-foreground">{m.milestone}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Success Tips */}
        <div className="bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/20 rounded-2xl p-6">
          <h3 className="font-bold mb-4 text-foreground">Tips for Success</h3>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {[
              "✨ Stay consistent with 10 hours/week",
              "🎯 Build projects, don't just watch tutorials",
              "🤝 Network with people in your field",
              "📊 Track your progress weekly",
            ].map((tip, i) => (
              <li key={i} className="text-sm text-muted-foreground">{tip}</li>
            ))}
          </ul>
        </div>
      </div>
    );
  } catch {
    return <ReactMarkdown>{result}</ReactMarkdown>;
  }
}

export function Home() {
  const [, setLocation] = useLocation();
  const search = useSearch();
  const { toast } = useToast();

  const { data: suggestions, isLoading: suggestionsLoading } = useGetCareerSuggestions();
  const saveAnalysis = useSaveAnalysis();

  const careerFromQuiz = new URLSearchParams(search).get("career") ?? "";

  const [career, setCareer] = useState(careerFromQuiz);
  const [currentSkills, setCurrentSkills] = useState("");
  const [educationLevel, setEducationLevel] = useState("");

  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState("");
  const [isDone, setIsDone] = useState(false);
  const resultEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (result && !isDone) {
      resultEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [result, isDone]);

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!career.trim()) {
      toast({ title: "Please enter a career goal", variant: "destructive" });
      return;
    }

    setIsAnalyzing(true);
    setResult("");
    setIsDone(false);

    try {
      // Generate mock roadmap
      const mockRoadmap = generateSkillRoadmap(career, currentSkills, educationLevel);
      
      // Set result directly without streaming (it's just JSON)
      setResult(mockRoadmap);
      setIsDone(true);
      setIsAnalyzing(false);
    } catch (error) {
      console.error(error);
      toast({
        title: "Analysis failed",
        description: "Something went wrong. Please try again.",
        variant: "destructive",
      });
      setIsAnalyzing(false);
    }
  };

  const generateSkillRoadmap = (career: string, currentSkills: string, educationLevel: string) => {
    // Return JSON string that will be parsed by VisualRoadmap component
    return JSON.stringify({
      type: "visual_roadmap",
      career,
      currentSkills: currentSkills || "None specified",
      educationLevel: educationLevel || "Not specified",
    });
  };

  const handleSave = () => {
    if (!result || !career) return;

    saveAnalysis.mutate(
      {
        data: {
          career,
          currentSkills: currentSkills || null,
          educationLevel: educationLevel || null,
          result,
        },
      },
      {
        onSuccess: (saved) => {
          toast({ title: "Analysis saved successfully!" });
          setLocation(`/analysis/${saved.id}`);
        },
        onError: () => {
          toast({ title: "Failed to save", variant: "destructive" });
        },
      }
    );
  };

  if (isAnalyzing || result) {
    return (
      <div className="container mx-auto max-w-4xl px-4 py-12">
        <div className="space-y-8 animate-in fade-in duration-500">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold">Your Skill Roadmap</h2>
              <p className="text-muted-foreground">Path to becoming a {career}</p>
            </div>
            {!isAnalyzing && (
              <Button
                variant="ghost"
                onClick={() => {
                  setResult("");
                  setCareer(careerFromQuiz);
                  setIsDone(false);
                }}
              >
                <LucideX className="mr-2 h-4 w-4" /> Start Over
              </Button>
            )}
          </div>

          <Card className="border-border shadow-lg relative overflow-hidden">
            {isAnalyzing && (
              <div className="absolute top-0 left-0 w-full h-1 bg-primary/20">
                <div className="h-full bg-primary animate-[pulse_2s_ease-in-out_infinite] w-1/3" />
              </div>
            )}
            <CardContent className="p-6 md:p-8">
              {result ? (
                <VisualRoadmap result={result} />
              ) : (
                <div className="flex items-center justify-center py-12 text-muted-foreground">
                  <LucideWand2 className="h-6 w-6 mr-2 animate-spin" />
                  <span>Analyzing your profile and generating roadmap...</span>
                </div>
              )}
              <div ref={resultEndRef} />
            </CardContent>
          </Card>

          {isDone && (
            <div className="flex justify-center pt-4 animate-in slide-in-from-bottom-4 duration-500 fade-in">
              <Button
                size="lg"
                onClick={handleSave}
                disabled={saveAnalysis.isPending}
                className="px-8 shadow-lg shadow-primary/20"
              >
                {saveAnalysis.isPending ? (
                  <div className="h-5 w-5 border-2 border-current border-t-transparent rounded-full animate-spin mr-2" />
                ) : (
                  <LucideCheckCircle2 className="mr-2 h-5 w-5" />
                )}
                Save This Analysis
              </Button>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto max-w-4xl px-4 py-12">
      <div className="space-y-12 animate-in fade-in slide-in-from-bottom-8 duration-700">

        <div className="text-center space-y-4">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-foreground">
            Map your path to <span className="text-primary">success</span>.
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
            Discover careers that match your personality, then get a personalized AI roadmap to get there.
          </p>
        </div>

        {!careerFromQuiz && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Link href="/quiz">
              <Card className="group cursor-pointer border-2 border-primary/20 hover:border-primary/60 transition-all duration-200 shadow-sm hover:shadow-lg hover:shadow-primary/10 bg-gradient-to-br from-primary/5 to-transparent h-full">
                <CardContent className="p-6 flex flex-col h-full">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    <LucideCompass className="h-6 w-6" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">Not sure yet?</h3>
                  <p className="text-muted-foreground text-sm mb-4 flex-1">
                    Take our 8-question quiz and let AI match you to careers based on your personality and interests.
                  </p>
                  <div className="flex items-center text-primary font-medium text-sm group-hover:gap-3 gap-2 transition-all">
                    Take the Career Quiz
                    <LucideArrowRight className="h-4 w-4" />
                  </div>
                </CardContent>
              </Card>
            </Link>

            <Card className="border-2 border-border/50 hover:border-secondary/50 transition-all duration-200 shadow-sm hover:shadow-md bg-gradient-to-br from-secondary/5 to-transparent">
              <CardContent className="p-6 flex flex-col h-full">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-secondary/15 text-secondary mb-4">
                  <LucideBriefcase className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold mb-2">Know your dream career?</h3>
                <p className="text-muted-foreground text-sm mb-4 flex-1">
                  Enter your goal directly and get a personalized step-by-step skill roadmap right away.
                </p>
                <p className="text-xs text-muted-foreground/70 font-medium uppercase tracking-wide">↓ Fill in below</p>
              </CardContent>
            </Card>
          </div>
        )}

        {careerFromQuiz && (
          <div className="flex items-center gap-3 p-4 rounded-2xl bg-primary/5 border border-primary/20">
            <LucideSparkles className="h-5 w-5 text-primary flex-shrink-0" />
            <div className="flex-1">
              <p className="text-sm font-medium text-foreground">
                Great match from your quiz! We've pre-filled your career goal.
              </p>
              <p className="text-xs text-muted-foreground">You can edit it below or add your current skills for a more personalized roadmap.</p>
            </div>
            <Link href="/quiz">
              <Button variant="ghost" size="sm" className="text-primary hover:bg-primary/10">
                Retake Quiz
              </Button>
            </Link>
          </div>
        )}

        <Card className="border-border/50 shadow-xl shadow-primary/5">
          <CardContent className="p-6 sm:p-8">
            <form onSubmit={handleAnalyze} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="career" className="text-base font-semibold flex items-center gap-2">
                  <LucideBriefcase className="h-4 w-4 text-primary" />
                  What's your dream career? *
                </Label>
                <Input
                  id="career"
                  value={career}
                  onChange={(e) => setCareer(e.target.value)}
                  placeholder="e.g. Frontend Developer, Data Analyst, Graphic Designer"
                  className="text-lg py-6"
                  required
                />

                {suggestionsLoading ? (
                  <div className="flex gap-2 animate-pulse mt-3">
                    <div className="h-8 w-24 bg-muted rounded-full" />
                    <div className="h-8 w-32 bg-muted rounded-full" />
                  </div>
                ) : Array.isArray(suggestions) && suggestions.length > 0 ? (
                  <div className="pt-3">
                    <p className="text-xs text-muted-foreground mb-2">Popular paths:</p>
                    <div className="flex flex-wrap gap-2">
                      {suggestions.map((s, i) => (
                        <Badge
                          key={i}
                          variant="secondary"
                          className="cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors px-3 py-1"
                          onClick={() => setCareer(s.title)}
                        >
                          {s.title}
                        </Badge>
                      ))}
                    </div>
                  </div>
                ) : null}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="education" className="font-semibold flex items-center gap-2">
                    <LucideGraduationCap className="h-4 w-4 text-secondary" />
                    Current Education Level
                  </Label>
                  <Input
                    id="education"
                    value={educationLevel}
                    onChange={(e) => setEducationLevel(e.target.value)}
                    placeholder="e.g. 2nd Year College, High School"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="skills" className="font-semibold flex items-center gap-2">
                    <LucideSparkles className="h-4 w-4 text-accent-foreground" />
                    Skills You Already Have
                  </Label>
                  <Input
                    id="skills"
                    value={currentSkills}
                    onChange={(e) => setCurrentSkills(e.target.value)}
                    placeholder="e.g. Basic HTML, Communication"
                  />
                </div>
              </div>

              <Button
                type="submit"
                size="lg"
                className="w-full text-lg h-14 mt-4"
                disabled={!career.trim()}
              >
                <LucideWand2 className="mr-2 h-5 w-5" />
                Generate My Roadmap
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
