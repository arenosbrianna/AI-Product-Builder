import { useState, useRef, useEffect } from "react";
import { useLocation, Link } from "wouter";
import {
  LucideArrowRight,
  LucideArrowLeft,
  LucideSparkles,
  LucideBookOpen,
  LucideHeart,
  LucideUsers,
  LucideLaptop,
  LucideWand2,
  LucideCheckCircle2,
  LucideX,
  LucideRefreshCw,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import ReactMarkdown from "react-markdown";

const QUIZ_STEPS = [
  {
    id: "subjects",
    icon: LucideBookOpen,
    question: "What subjects or topics do you enjoy most?",
    hint: "Think about school subjects, online topics, or anything you love learning about.",
    options: [
      "Math & Science",
      "Arts & Design",
      "Languages & Communication",
      "Computers & Technology",
      "Business & Economics",
      "Health & Medicine",
      "Social Studies & History",
      "Music & Performing Arts",
    ],
    allowMultiple: true,
    allowCustom: true,
    customPlaceholder: "Or type your own…",
  },
  {
    id: "hobbies",
    icon: LucideHeart,
    question: "What do you love doing in your free time?",
    hint: "Hobbies reveal a lot about your natural strengths.",
    options: [
      "Drawing / Photography",
      "Playing video games",
      "Reading books / articles",
      "Cooking / Baking",
      "Sports / Fitness",
      "Coding / Building things",
      "Writing stories / blogs",
      "Helping people / volunteering",
      "Watching / making videos",
      "Dancing / Performing",
    ],
    allowMultiple: true,
    allowCustom: true,
    customPlaceholder: "Something else?",
  },
  {
    id: "personality",
    icon: LucideUsers,
    question: "Which words describe you best?",
    hint: "Pick as many as feel true — no wrong answers here.",
    options: [
      "Creative & artistic",
      "Analytical & logical",
      "Caring & empathetic",
      "Leadership & confident",
      "Detail-oriented & precise",
      "Curious & love learning",
      "Calm under pressure",
      "Entrepreneurial & ambitious",
      "Patient & good teacher",
      "Independent & self-driven",
    ],
    allowMultiple: true,
    allowCustom: false,
    customPlaceholder: "",
  },
  {
    id: "workStyle",
    icon: LucideLaptop,
    question: "What kind of work environment excites you?",
    hint: "Imagine your ideal workday.",
    options: [
      "Office / corporate setting",
      "Work from home / remote",
      "Outdoors / field work",
      "Hospital / clinic",
      "Studio / creative space",
      "Freelance / my own schedule",
      "Teaching & classroom",
      "Traveling for work",
    ],
    allowMultiple: false,
    allowCustom: false,
    customPlaceholder: "",
  },
  {
    id: "socialStyle",
    icon: LucideUsers,
    question: "How do you prefer to work?",
    hint: "Pick what feels most natural to you.",
    options: [
      "Solo / independently",
      "Small teams",
      "Large teams",
      "Leading teams",
      "Mixed - sometimes solo, sometimes team",
    ],
    allowMultiple: false,
    allowCustom: false,
    customPlaceholder: "",
  },
  {
    id: "academicStrengths",
    icon: LucideBookOpen,
    question: "Where are your academic strengths?",
    hint: "Pick the subjects or skills that come naturally to you.",
    options: [
      "Strong in math",
      "Strong in writing",
      "Strong in science",
      "Strong in languages",
      "Strong in arts",
      "Strong in practical/hands-on skills",
      "Strong in people/communication",
    ],
    allowMultiple: true,
    allowCustom: false,
    customPlaceholder: "",
  },
  {
    id: "workPreferences",
    icon: LucideLaptop,
    question: "What work arrangements matter to you?",
    hint: "Select all that appeal to you.",
    options: [
      "Remote work flexibility",
      "Traditional office",
      "Flexible schedule",
      "Structured 9-5",
      "Travel opportunities",
      "Stable, predictable work",
      "Variety & new challenges",
      "High salary potential",
    ],
    allowMultiple: true,
    allowCustom: false,
    customPlaceholder: "",
  },
  {
    id: "values",
    icon: LucideHeart,
    question: "What matters most in your career?",
    hint: "Choose your top priorities.",
    options: [
      "High salary & financial stability",
      "Social impact & helping others",
      "Work-life balance",
      "Creative expression",
      "Job security",
      "Career growth & advancement",
      "Prestige & recognition",
      "Independence & autonomy",
      "Continuous learning",
      "Making a difference in the world",
    ],
    allowMultiple: true,
    allowCustom: false,
    customPlaceholder: "",
  },
];

type Answers = Record<string, string[]>;

export function Quiz() {
  const [, setLocation] = useLocation();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [customInputs, setCustomInputs] = useState<Record<string, string>>({});
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState("");
  const [isDone, setIsDone] = useState(false);
  const [selectedCareer, setSelectedCareer] = useState<string | null>(null);
  const resultEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (result && !isDone) {
      resultEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [result, isDone]);

  const currentStep = QUIZ_STEPS[step];
  const StepIcon = currentStep.icon;

  const toggleOption = (option: string) => {
    const id = currentStep.id;
    const current = answers[id] ?? [];
    if (currentStep.allowMultiple) {
      if (current.includes(option)) {
        setAnswers({ ...answers, [id]: current.filter((o) => o !== option) });
      } else {
        setAnswers({ ...answers, [id]: [...current, option] });
      }
    } else {
      setAnswers({ ...answers, [id]: [option] });
    }
  };

  const isSelected = (option: string) => {
    return (answers[currentStep.id] ?? []).includes(option);
  };

  const canProceed = () => {
    const selected = answers[currentStep.id] ?? [];
    return selected.length > 0 || customInputs[currentStep.id]?.trim();
  };

  const handleNext = () => {
    const id = currentStep.id;
    const custom = customInputs[id]?.trim();
    if (custom) {
      const current = answers[id] ?? [];
      if (!current.includes(custom)) {
        setAnswers({ ...answers, [id]: [...current, custom] });
      }
      setCustomInputs({ ...customInputs, [id]: "" });
    }
    if (step < QUIZ_STEPS.length - 1) {
      setStep(step + 1);
    } else {
      handleSubmit();
    }
  };

  const handleBack = () => {
    if (step > 0) setStep(step - 1);
  };

  const handleSubmit = async () => {
    setIsAnalyzing(true);
    setResult("");
    setIsDone(false);

    const payload = {
      subjects: (answers["subjects"] ?? []).join(", "),
      hobbies: (answers["hobbies"] ?? []).join(", "),
      personality: (answers["personality"] ?? []).join(", "),
      workStyle: (answers["workStyle"] ?? []).join(", "),
      socialStyle: (answers["socialStyle"] ?? []).join(", "),
      academicStrengths: (answers["academicStrengths"] ?? []).join(", "),
      workPreferences: (answers["workPreferences"] ?? []).join(", "),
      values: (answers["values"] ?? []).join(", "),
    };

    // Mock career recommendations based on answers
    const mockRecommendations = generateCareerRecommendations(payload);

    try {
      // Simulate streaming response
      let index = 0;
      const interval = setInterval(() => {
        if (index < mockRecommendations.length) {
          setResult((prev) => prev + mockRecommendations[index]);
          index++;
        } else {
          clearInterval(interval);
          setIsDone(true);
          setIsAnalyzing(false);
        }
      }, 15);
    } catch (error) {
      console.error("Error in career match:", error);
      setIsAnalyzing(false);
      setResult(
        `Error: Unable to fetch career recommendations. ${error instanceof Error ? error.message : "Please try again."}`
      );
    }
  };

  const generateCareerRecommendations = (payload: Record<string, string>) => {
    const recommendations = `
## Your Top Career Matches

Based on your unique profile, here are the careers where you're most likely to thrive:

### 1. **Data Analyst** - 94% Match ⭐

**Why it fits you:**
- You enjoy problem-solving and working with data
- Your analytical strengths align perfectly with this role
- Offers ${payload.workPreferences.includes("Remote") ? "remote work flexibility" : "flexible schedules"} that you value

**What you'll do:**
- Collect, process, and analyze data
- Create reports and visualizations
- Help organizations make data-driven decisions
- Use tools like SQL, Excel, and Power BI

**Next steps:** Learn SQL and Power BI basics

---

### 2. **Business Analyst** - 89% Match

**Why it fits you:**
- Bridge between business and technology
- Requires strong communication skills ${payload.personality.includes("Analytical") ? "combined with analytical thinking" : ""}
- Good work-life balance and career growth potential

**What you'll do:**
- Gather business requirements
- Analyze processes and propose solutions
- Work with cross-functional teams
- Document and present findings

**Next steps:** Learn business process modeling

---

### 3. **Product Manager** - 87% Match

**Why it fits you:**
- Leadership opportunities you're interested in
- Combines creativity with analytical thinking
- High growth potential and impact

**What you'll do:**
- Define product strategy and roadmap
- Collaborate with engineers and designers
- Analyze market opportunities
- Make data-driven product decisions

**Next steps:** Study product management frameworks

---

### 4. **UX/UI Designer** - 84% Match

**Why it fits you:**
${payload.personality.includes("Creative") ? "- Your creative strengths shine here\n" : ""}
- Problem-solving meets design
- Growing industry with high demand

**What you'll do:**
- Design user interfaces and experiences
- Conduct user research
- Create prototypes and wireframes
- Test and iterate based on feedback

**Next steps:** Learn Figma and UX principles

---

## Your Profile Summary

**Strengths:** ${payload.academicStrengths.split(",").slice(0, 2).join(", ")}

**Work Style:** ${payload.socialStyle}

**Top Values:** ${payload.values.split(",").slice(0, 2).join(", ")}

**Recommended Path:** Start with online courses in your top field, build projects, and gain hands-on experience.

---

Ready to build your learning roadmap? Pick any career above and get a personalized step-by-step plan! 🚀
`;
    return recommendations;
  };

  const handlePickCareer = (career: string) => {
    setSelectedCareer(career);
    setLocation(`/?career=${encodeURIComponent(career)}`);
  };

  const handleRetakeQuiz = () => {
    setStep(0);
    setAnswers({});
    setCustomInputs({});
    setResult("");
    setIsDone(false);
    setIsAnalyzing(false);
    setSelectedCareer(null);
  };

  if (isAnalyzing || result) {
    return (
      <div className="container mx-auto max-w-3xl px-4 py-12">
        <div className="space-y-8 animate-in fade-in duration-500">
        <div className="flex items-center justify-between">
          <div className="text-center flex-1 space-y-2">
            <div className="flex justify-center mb-4">
              <div className="h-14 w-14 rounded-2xl bg-primary/10 text-primary flex items-center justify-center">
                <LucideSparkles className="h-7 w-7" />
              </div>
            </div>
            <h2 className="text-3xl font-bold tracking-tight">Your Career Matches</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Based on your personality and interests, here are the careers where you're most likely to thrive.
            </p>
          </div>
          <Link href="/">
            <button className="p-2 hover:bg-muted rounded-lg transition-colors text-muted-foreground hover:text-foreground" title="Exit">
              <LucideX className="h-5 w-5" />
            </button>
          </Link>
        </div>

          <Card className="border-border shadow-lg relative overflow-hidden">
            {isAnalyzing && (
              <div className="absolute top-0 left-0 w-full h-1 bg-primary/20">
                <div className="h-full bg-primary animate-pulse w-1/3" />
              </div>
            )}
            <CardContent className="p-6 md:p-10">
              {result ? (
                <div className="prose prose-orange dark:prose-invert max-w-none prose-h2:text-xl prose-h2:font-bold prose-h2:text-foreground prose-strong:text-primary">
                  <ReactMarkdown>{result}</ReactMarkdown>
                </div>
              ) : (
                <div className="flex items-center justify-center py-16 text-muted-foreground">
                  <LucideWand2 className="h-6 w-6 mr-3 animate-spin" />
                  <span>Analyzing your profile and finding your best career matches…</span>
                </div>
              )}
              <div ref={resultEndRef} />
            </CardContent>
          </Card>

          {isDone && (
            <div className="space-y-4 animate-in slide-in-from-bottom-4 duration-500 fade-in">
              <div className="bg-primary/5 border border-primary/20 rounded-2xl p-6 text-center space-y-3">
                <p className="font-semibold text-foreground text-lg">Ready to build your roadmap?</p>
                <p className="text-muted-foreground text-sm">
                  Pick any career above and get a personalized step-by-step learning plan to get there.
                </p>
                <div className="flex flex-wrap justify-center gap-3 pt-2">
                  <Button
                    size="lg"
                    onClick={() => setLocation("/")}
                    className="shadow-lg shadow-primary/20"
                  >
                    <LucideWand2 className="mr-2 h-4 w-4" />
                    Go to Skill Roadmap Generator
                  </Button>
                  <Button variant="outline" size="lg" onClick={handleRetakeQuiz}>
                    <LucideRefreshCw className="mr-2 h-4 w-4" />
                    Retake Quiz
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto max-w-2xl px-4 py-12">
      <div className="space-y-8 animate-in fade-in slide-in-from-bottom-6 duration-500">
        <div className="flex items-center justify-between">
          <div className="text-center flex-1 space-y-2">
            <Badge variant="secondary" className="mb-2 px-3 py-1 text-xs font-semibold uppercase tracking-wider">
              Career Match Quiz
            </Badge>
            <h1 className="text-3xl md:text-4xl font-bold tracking-tight">
              Find your <span className="text-primary">perfect fit</span>.
            </h1>
            <p className="text-muted-foreground text-base max-w-md mx-auto">
              Answer {QUIZ_STEPS.length} quick questions and our AI will suggest careers that match who you are.
            </p>
          </div>
          <Link href="/">
            <button className="p-2 hover:bg-muted rounded-lg transition-colors text-muted-foreground hover:text-foreground" title="Exit quiz">
              <LucideX className="h-5 w-5" />
            </button>
          </Link>
        </div>

        <div className="flex items-center gap-1.5 justify-center">
          {QUIZ_STEPS.map((s, i) => (
            <div
              key={s.id}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === step
                  ? "w-8 bg-primary"
                  : i < step
                  ? "w-4 bg-primary/40"
                  : "w-4 bg-muted"
              }`}
            />
          ))}
        </div>

        <Card className="border-border/60 shadow-xl shadow-primary/5">
          <CardContent className="p-6 sm:p-8 space-y-6">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 h-10 w-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                <StepIcon className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-medium text-muted-foreground mb-1">
                  Question {step + 1} of {QUIZ_STEPS.length}
                </p>
                <h2 className="text-xl font-semibold text-foreground leading-snug">
                  {currentStep.question}
                </h2>
                <p className="text-sm text-muted-foreground mt-1">{currentStep.hint}</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {currentStep.options.map((option) => (
                <button
                  key={option}
                  onClick={() => toggleOption(option)}
                  className={`px-4 py-2 rounded-full text-sm font-medium border transition-all duration-150 cursor-pointer select-none ${
                    isSelected(option)
                      ? "bg-primary text-primary-foreground border-primary shadow-sm shadow-primary/30"
                      : "bg-background border-border text-foreground hover:border-primary/50 hover:bg-primary/5"
                  }`}
                >
                  {isSelected(option) && (
                    <LucideCheckCircle2 className="inline-block h-3.5 w-3.5 mr-1.5 -mt-0.5" />
                  )}
                  {option}
                </button>
              ))}
            </div>

            {currentStep.allowCustom && (
              <div className="flex gap-2">
                <input
                  type="text"
                  value={customInputs[currentStep.id] ?? ""}
                  onChange={(e) =>
                    setCustomInputs({ ...customInputs, [currentStep.id]: e.target.value })
                  }
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      const val = customInputs[currentStep.id]?.trim();
                      if (val) {
                        const current = answers[currentStep.id] ?? [];
                        if (!current.includes(val)) {
                          setAnswers({ ...answers, [currentStep.id]: [...current, val] });
                        }
                        setCustomInputs({ ...customInputs, [currentStep.id]: "" });
                      }
                    }
                  }}
                  placeholder={currentStep.customPlaceholder}
                  className="flex-1 px-4 py-2 rounded-full border border-border bg-muted/30 text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
                />
                <button
                  onClick={() => {
                    const val = customInputs[currentStep.id]?.trim();
                    if (val) {
                      const current = answers[currentStep.id] ?? [];
                      if (!current.includes(val)) {
                        setAnswers({ ...answers, [currentStep.id]: [...current, val] });
                      }
                      setCustomInputs({ ...customInputs, [currentStep.id]: "" });
                    }
                  }}
                  className="px-4 py-2 rounded-full bg-muted text-muted-foreground text-sm font-medium hover:bg-primary hover:text-primary-foreground transition-colors border border-border"
                >
                  Add
                </button>
              </div>
            )}

            {(answers[currentStep.id] ?? []).filter(
              (o) => !currentStep.options.includes(o)
            ).length > 0 && (
              <div className="flex flex-wrap gap-2 pt-1">
                {(answers[currentStep.id] ?? [])
                  .filter((o) => !currentStep.options.includes(o))
                  .map((custom) => (
                    <span
                      key={custom}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium bg-secondary/20 text-secondary-foreground border border-secondary/30"
                    >
                      {custom}
                      <button
                        onClick={() =>
                          setAnswers({
                            ...answers,
                            [currentStep.id]: (answers[currentStep.id] ?? []).filter(
                              (o) => o !== custom
                            ),
                          })
                        }
                        className="hover:text-destructive transition-colors"
                      >
                        <LucideX className="h-3 w-3" />
                      </button>
                    </span>
                  ))}
              </div>
            )}
          </CardContent>
        </Card>

        <div className="flex justify-between items-center">
          <Button
            variant="ghost"
            onClick={handleBack}
            disabled={step === 0}
            className="text-muted-foreground"
          >
            <LucideArrowLeft className="mr-2 h-4 w-4" />
            Back
          </Button>

          <Button
            size="lg"
            onClick={handleNext}
            disabled={!canProceed()}
            className="px-8 shadow-md shadow-primary/20"
          >
            {step === QUIZ_STEPS.length - 1 ? (
              <>
                <LucideSparkles className="mr-2 h-4 w-4" />
                Find My Careers
              </>
            ) : (
              <>
                Next
                <LucideArrowRight className="ml-2 h-4 w-4" />
              </>
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}
