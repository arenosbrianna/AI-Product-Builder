import { Link } from "wouter";
import { useListAnalyses, useDeleteAnalysis, getListAnalysesQueryKey } from "@workspace/api-client-react";
import { LucideHistory, LucideBriefcase, LucideCalendar, LucideChevronRight, LucideTrash2, LucideFileText } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { format } from "date-fns";

export function History() {
  const { data: analyses, isLoading } = useListAnalyses();
  const deleteAnalysis = useDeleteAnalysis();
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const handleDelete = (id: number) => {
    deleteAnalysis.mutate(
      { id },
      {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: getListAnalysesQueryKey() });
          toast({ title: "Analysis deleted" });
        },
        onError: () => {
          toast({ title: "Failed to delete analysis", variant: "destructive" });
        }
      }
    );
  };

  return (
    <div className="container mx-auto max-w-4xl px-4 py-12">
      <div className="flex items-center gap-3 mb-8">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-secondary/20 text-secondary shadow-sm">
          <LucideHistory className="h-6 w-6" />
        </div>
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Saved Paths</h1>
          <p className="text-muted-foreground">Your personalized skill roadmaps and career analyses.</p>
        </div>
      </div>

      {isLoading ? (
        <div className="grid gap-4 md:grid-cols-2">
          {[1, 2, 3, 4].map(i => (
            <Card key={i} className="animate-pulse">
              <CardContent className="p-6 h-40 flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="h-6 w-3/4 bg-muted rounded-md" />
                  <div className="h-4 w-1/2 bg-muted/50 rounded-md" />
                </div>
                <div className="h-4 w-1/4 bg-muted/30 rounded-md mt-auto" />
              </CardContent>
            </Card>
          ))}
        </div>
      ) : analyses && analyses.length > 0 ? (
        <div className="grid gap-4 md:grid-cols-2 animate-in fade-in slide-in-from-bottom-4 duration-500">
          {analyses.map((analysis) => (
            <Card key={analysis.id} className="group relative overflow-hidden border-border/50 hover:border-primary/30 transition-colors shadow-sm hover:shadow-md">
              <CardContent className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-2 text-primary font-medium">
                    <LucideBriefcase className="h-4 w-4" />
                    <span className="line-clamp-1">{analysis.career}</span>
                  </div>
                  <AlertDialog>
                    <AlertDialogTrigger asChild>
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-destructive hover:bg-destructive/10 z-10 -mt-2 -mr-2">
                        <LucideTrash2 className="h-4 w-4" />
                      </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle>Delete this analysis?</AlertDialogTitle>
                        <AlertDialogDescription>
                          This will permanently delete your saved roadmap for {analysis.career}. This action cannot be undone.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction onClick={() => handleDelete(analysis.id)} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
                          Delete
                        </AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                </div>
                
                <p className="text-sm text-muted-foreground mb-6 line-clamp-2">
                  {analysis.result.replace(/#/g, '').slice(0, 100)}...
                </p>
                
                <div className="flex items-center justify-between mt-auto pt-4 border-t border-border/50">
                  <div className="flex items-center gap-1.5 text-xs text-muted-foreground/80">
                    <LucideCalendar className="h-3 w-3" />
                    {format(new Date(analysis.createdAt), "MMM d, yyyy")}
                  </div>
                  
                  <Link href={`/analysis/${analysis.id}`} className="text-sm font-medium text-secondary flex items-center gap-1 hover:underline">
                    View Roadmap <LucideChevronRight className="h-4 w-4" />
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <Card className="border-dashed border-2 border-border/60 bg-muted/10 animate-in fade-in duration-700">
          <CardContent className="flex flex-col items-center justify-center py-20 text-center px-4">
            <div className="h-20 w-20 rounded-full bg-primary/10 text-primary flex items-center justify-center mb-6">
              <LucideFileText className="h-10 w-10" />
            </div>
            <h3 className="text-2xl font-semibold mb-2">No saved paths yet</h3>
            <p className="text-muted-foreground max-w-md mx-auto mb-8">
              Generate your first skill roadmap to see it appear here. You can refer back to it anytime to track your progress.
            </p>
            <Link href="/" className="inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground shadow hover:bg-primary/90 h-10 px-8 py-2">
              Generate a Roadmap
            </Link>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
