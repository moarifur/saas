import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Users, Clock, Target } from "lucide-react";

interface MeetingOverviewProps {
  totalItems: number;
  completedItems: number;
  totalEstimatedTime: string;
}

export const MeetingOverview = ({ totalItems, completedItems, totalEstimatedTime }: MeetingOverviewProps) => {
  const progressPercentage = totalItems > 0 ? (completedItems / totalItems) * 100 : 0;

  return (
    <Card className="mb-8 bg-gradient-to-r from-primary/10 to-accent/10 border-primary/20">
      <CardHeader>
        <CardTitle className="text-2xl font-bold text-primary">
          IT Company Founding Meeting
        </CardTitle>
        <p className="text-muted-foreground">
          Establish the foundation for our international IT company focused on SME SAAS solutions
        </p>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-primary/10 rounded-lg">
              <Clock className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Duration</p>
              <p className="font-semibold">{totalEstimatedTime}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="p-2 bg-accent/10 rounded-lg">
              <Users className="w-5 h-5 text-accent" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Attendees</p>
              <p className="font-semibold">4 Members</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="p-2 bg-success/10 rounded-lg">
              <Target className="w-5 h-5 text-success" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Progress</p>
              <p className="font-semibold">{completedItems}/{totalItems} Tasks</p>
            </div>
          </div>
        </div>
        
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium">Overall Progress</span>
            <Badge 
              variant={progressPercentage === 100 ? "default" : "secondary"}
              className="text-sm"
            >
              {progressPercentage.toFixed(0)}% Complete
            </Badge>
          </div>
          <Progress value={progressPercentage} className="h-3" />
        </div>

        <div className="mt-6 p-4 bg-card border rounded-lg">
          <h4 className="font-semibold mb-2">Team Members:</h4>
          <p className="text-sm text-muted-foreground">
            Mohammad Arifur Rahman (Developer & Product Manager), Mohammad Anisur Rahman (Director & QA Analyst), Mohammed Salehuzzaman (DevOps and Risk Manager)
          </p>
        </div>
      </CardContent>
    </Card>
  );
};