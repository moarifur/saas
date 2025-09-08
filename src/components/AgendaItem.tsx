import { AgendaItem as AgendaItemType } from "@/types/todo";
import { TodoSection } from "./TodoSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock } from "lucide-react";
import { Progress } from "@/components/ui/progress";

interface AgendaItemProps {
  agendaItem: AgendaItemType;
  onToggleItem: (itemId: string) => void;
  onDeleteItem?: (itemId: string) => void;
  onUpdateNotes?: (itemId: string, notes: string) => void;
}

export const AgendaItem = ({ agendaItem, onToggleItem, onDeleteItem, onUpdateNotes }: AgendaItemProps) => {
  const allItems = agendaItem.sections.flatMap(section => section.items);
  const completedItems = allItems.filter(item => item.completed).length;
  const totalItems = allItems.length;
  const progressPercentage = totalItems > 0 ? (completedItems / totalItems) * 100 : 0;

  return (
    <Card className="mb-8 border-2">
      <CardHeader className="bg-primary/5 border-b">
        <div className="flex items-center justify-between">
          <CardTitle className="text-xl text-primary">{agendaItem.title}</CardTitle>
          <div className="flex items-center gap-3">
            <Badge variant="outline" className="flex items-center gap-1">
              <Clock className="w-3 h-3" />
              {agendaItem.timeEstimate}
            </Badge>
            <Badge 
              variant={progressPercentage === 100 ? "default" : "secondary"}
              className="text-sm"
            >
              {completedItems}/{totalItems}
            </Badge>
          </div>
        </div>
        <div className="mt-3">
          <Progress value={progressPercentage} className="h-3" />
          <p className="text-xs text-muted-foreground mt-1">
            {progressPercentage.toFixed(0)}% complete
          </p>
        </div>
      </CardHeader>
      <CardContent className="pt-6">
        {agendaItem.sections.map((section) => (
          <TodoSection
            key={section.id}
            section={section}
            onToggleItem={onToggleItem}
            onDeleteItem={onDeleteItem}
            onUpdateNotes={onUpdateNotes}
          />
        ))}
      </CardContent>
    </Card>
  );
};