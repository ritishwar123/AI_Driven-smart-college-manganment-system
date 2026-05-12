import { DashboardLayout } from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { mockFeedback } from "@/data/mockData";
import { Star } from "lucide-react";

const Feedback = () => {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold">Student Feedback</h1>
          <p className="text-sm text-muted-foreground">Ratings and comments by subject and faculty</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {mockFeedback.map((fb) => (
            <Card key={fb.id} className="card-hover">
              <CardContent className="p-5 space-y-3">
                <div>
                  <h3 className="font-semibold text-sm">{fb.subject}</h3>
                  <p className="text-xs text-muted-foreground">{fb.faculty}</p>
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star
                        key={s}
                        className={`h-4 w-4 ${s <= Math.floor(fb.rating) ? "fill-warning text-warning" : "text-border"}`}
                      />
                    ))}
                  </div>
                  <span className="text-sm font-bold">{fb.rating}</span>
                  <span className="text-xs text-muted-foreground">({fb.comments} reviews)</span>
                </div>
                <div className="p-2.5 rounded-md bg-muted/50">
                  <p className="text-xs text-muted-foreground italic">"{fb.topComment}"</p>
                </div>
                <p className="text-[11px] text-muted-foreground/60">{fb.semester}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Feedback;
