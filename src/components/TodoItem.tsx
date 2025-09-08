import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { TodoItem as TodoItemType } from "@/types/todo";
import { cn } from "@/lib/utils";
import { useState } from "react";

interface TodoItemProps {
  item: TodoItemType;
  onToggle: (id: string) => void;
  onEdit?: (id: string, newText: string) => void;
  onDelete?: (id: string) => void;
  onUpdateNotes?: (id: string, notes: string) => void;
}

export const TodoItem = ({ item, onToggle, onEdit, onDelete, onUpdateNotes }: TodoItemProps) => {
  const [notes, setNotes] = useState(item.notes || "");

  const handleNotesChange = (value: string) => {
    setNotes(value);
    onUpdateNotes?.(item.id, value);
  };

  return (
    <div className={cn(
      "p-3 rounded-lg border transition-all duration-200",
      "hover:bg-muted/50 group",
      item.completed && "bg-muted/30"
    )}>
      <div className="flex items-start gap-3">
        <Checkbox
          id={item.id}
          checked={item.completed}
          onCheckedChange={() => onToggle(item.id)}
          className="mt-0.5"
        />
        <label
          htmlFor={item.id}
          className={cn(
            "flex-1 text-sm leading-relaxed cursor-pointer transition-all duration-200",
            item.completed && "line-through text-muted-foreground"
          )}
        >
          {item.text}
        </label>
        {item.isCustom && onDelete && (
          <button
            onClick={() => onDelete(item.id)}
            className="opacity-0 group-hover:opacity-100 text-destructive hover:text-destructive/80 text-xs p-1 transition-opacity duration-200"
            title="Delete custom item"
          >
            ×
          </button>
        )}
      </div>
      <div className="mt-3 ml-7">
        <Input
          placeholder="Add meeting notes or decisions here..."
          value={notes}
          onChange={(e) => handleNotesChange(e.target.value)}
          className="text-sm"
        />
      </div>
    </div>
  );
};