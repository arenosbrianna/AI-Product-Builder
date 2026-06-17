import { useRoute, Link } from "wouter";
import { useGetAnalysis } from "@workspace/api-client-react";
import { LucideArrowLeft, LucideBriefcase, LucideGraduationCap, LucideSparkles, LucideCalendar } from "lucide-react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import ReactMarkdown from "react-markdown";
import { format } from "date-fns";

export function AnalysisDetail() {
  const [, params] = useRoute("/analysis/:id");
  const id = params?.id ? parseInt(params.id, 10) : 0;
  
  const { data: analysis, isLoading, error } = useGetAnalysis(id, {
    query: {
      queryKey: ["analysis", id],
      enabled: !!id
    }
  });

  if (isLoading) {
    return (
      <div className="container mx-auto max-w-4xl px-4 py-12">
        <div className="animate-pulse space-y-8">
          <div className="h-8 w-24 bg-muted rounded-md mb-8" />
          <div className="h-12 w-3/4 bg-muted rounded-md" />
          <div className="flex gap-4">
            <div className="h-6 w-32 bg-muted rounded-full" />
            <div className="h-6 w-32 bg-muted rounded-full" />
          </div>
          <Card>
            <CardContent className="p-8 space-y-4">
              <div className="h-4 bg-muted rounded-md w-full" />
              <div className="h-4 bg-muted rounded-md w-5/6" />
              <div className="h-4 bg-muted rounded-md w-full" />
              <div className="h-4 bg-muted rounded-md w-4/5" />
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  if (error || !analysis) {
    return (
      <div className="container mx-auto max-w-4xl px-4 py-20 text-center">
        <h2 className="text-2xl font-bold mb-4">Analysis Not Found</h2>
        <p className="text-muted-foreground mb-8">We couldn't find the skill roadmap you're looking for.</p>
        <Link href="/history" className="inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring bg-primary text-primary-foreground shadow hover:bg-primary/90 h-10 px-8 py-2">
          Back to Saved Paths
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto max-w-4xl px-4 py-8 md:py-12 animate-in fade-in duration-500">
      <Link href="/history" className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-primary mb-8 transition-colors">
        <LucideArrowLeft className="mr-2 h-4 w-4" /> Back to History
      </Link>

      <div className="space-y-8">
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
            <LucideCalendar className="h-4 w-4" />
            {format(new Date(analysis.createdAt), "MMMM d, yyyy")}
          </div>
          
          <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-foreground flex items-center gap-3">
            Path to <span className="text-primary">{analysis.career}</span>
          </h1>
          
          <div className="flex flex-wrap gap-3 pt-2">
            {analysis.educationLevel && (
              <Badge variant="outline" className="px-3 py-1.5 text-sm font-normal bg-background/50 flex items-center gap-2">
                <LucideGraduationCap className="h-3.5 w-3.5 text-secondary" />
                {analysis.educationLevel}
              </Badge>
            )}
            {analysis.currentSkills && (
              <Badge variant="outline" className="px-3 py-1.5 text-sm font-normal bg-background/50 flex items-center gap-2">
                <LucideSparkles className="h-3.5 w-3.5 text-accent-foreground" />
                {analysis.currentSkills}
              </Badge>
            )}
          </div>
        </div>

        <Card className="border-border shadow-lg overflow-hidden">
          <div className="h-2 bg-gradient-to-r from-primary via-secondary to-accent-foreground w-full" />
          <CardContent className="p-6 md:p-10">
            <div className="prose prose-orange dark:prose-invert max-w-none prose-headings:font-bold prose-h1:text-3xl prose-h2:text-2xl prose-h3:text-xl prose-a:text-primary">
              <ReactMarkdown>{analysis.result}</ReactMarkdown>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
