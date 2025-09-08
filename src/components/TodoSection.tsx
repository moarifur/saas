import { TodoSection as TodoSectionType } from "@/types/todo";
import { TodoItem } from "./TodoItem";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";

interface TodoSectionProps {
  section: TodoSectionType;
  onToggleItem: (itemId: string) => void;
  onDeleteItem?: (itemId: string) => void;
  onUpdateNotes?: (itemId: string, notes: string) => void;
}

export const TodoSection = ({ section, onToggleItem, onDeleteItem, onUpdateNotes }: TodoSectionProps) => {
  const completedItems = section.items.filter(item => item.completed).length;
  const totalItems = section.items.length;
  const progressPercentage = totalItems > 0 ? (completedItems / totalItems) * 100 : 0;

  return (
    <Card className="mb-6">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg">{section.title}</CardTitle>
          <Badge variant="secondary" className="text-xs">
            {completedItems}/{totalItems}
          </Badge>
        </div>
        <Progress value={progressPercentage} className="h-2" />
      </CardHeader>
      <CardContent className="space-y-2">
        {section.items.map((item) => (
          <TodoItem
            key={item.id}
            item={item}
            onToggle={onToggleItem}
            onDelete={onDeleteItem}
            onUpdateNotes={onUpdateNotes}
          />
        ))}
      </CardContent>
    </Card>
  );
};