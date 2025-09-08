import { MeetingOverview } from "@/components/MeetingOverview";
import { AgendaItem } from "@/components/AgendaItem";
import { AddTodoForm } from "@/components/AddTodoForm";
import { TodoSection } from "@/components/TodoSection";
import { useTodoData } from "@/hooks/useTodoData";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, Users, FileText } from "lucide-react";

const Index = () => {
  const {
    agendaItems,
    customTodos,
    preparation,
    materials,
    metrics,
    totalItems,
    completedItems,
    toggleItem,
    addCustomTodo,
    deleteCustomTodo,
    updateItemNotes
  } = useTodoData();

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <MeetingOverview 
          totalItems={totalItems}
          completedItems={completedItems}
          totalEstimatedTime="3-4 hours"
        />

        <AddTodoForm onAdd={addCustomTodo} />

        {/* Custom Todos */}
        {customTodos.length > 0 && (
          <TodoSection
            section={{
              id: "custom-section",
              title: "Custom Meeting Notes",
              items: customTodos
            }}
            onToggleItem={toggleItem}
            onDeleteItem={deleteCustomTodo}
            onUpdateNotes={updateItemNotes}
          />
        )}

        {/* Main Agenda Items */}
        <div className="space-y-8">
          {agendaItems.map((agendaItem) => (
            <AgendaItem
              key={agendaItem.id}
              agendaItem={agendaItem}
              onToggleItem={toggleItem}
              onUpdateNotes={updateItemNotes}
            />
          ))}
        </div>

        {/* Additional Sections */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
          <Card>
            <CardHeader className="bg-accent/5">
              <CardTitle className="flex items-center gap-2 text-accent">
                <Users className="w-5 h-5" />
                Meeting Preparation
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="space-y-2">
                {preparation.map((item) => (
                  <div key={item.id} className="flex items-start gap-3 p-2 rounded hover:bg-muted/50">
                    <input
                      type="checkbox"
                      checked={item.completed}
                      onChange={() => toggleItem(item.id)}
                      className="mt-1"
                    />
                    <label className={`text-sm cursor-pointer ${item.completed ? 'line-through text-muted-foreground' : ''}`}>
                      {item.text}
                    </label>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="bg-warning/5">
              <CardTitle className="flex items-center gap-2 text-warning">
                <FileText className="w-5 h-5" />
                Required Materials
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="space-y-2">
                {materials.map((item) => (
                  <div key={item.id} className="flex items-start gap-3 p-2 rounded hover:bg-muted/50">
                    <input
                      type="checkbox"
                      checked={item.completed}
                      onChange={() => toggleItem(item.id)}
                      className="mt-1"
                    />
                    <label className={`text-sm cursor-pointer ${item.completed ? 'line-through text-muted-foreground' : ''}`}>
                      {item.text}
                    </label>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Success Metrics */}
        <Card className="mt-6 border-success/20 bg-success/5">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-success">
              <CheckCircle className="w-5 h-5" />
              Meeting Success Metrics
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {metrics.map((item) => (
                <div key={item.id} className="flex items-start gap-3 p-2 rounded hover:bg-success/10">
                  <input
                    type="checkbox"
                    checked={item.completed}
                    onChange={() => toggleItem(item.id)}
                    className="mt-1"
                  />
                  <label className={`text-sm cursor-pointer ${item.completed ? 'line-through text-muted-foreground' : ''}`}>
                    {item.text}
                  </label>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Index;
