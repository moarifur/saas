export interface TodoItem {
  id: string;
  text: string;
  completed: boolean;
  isCustom?: boolean;
  notes?: string;
}

export interface TodoSection {
  id: string;
  title: string;
  items: TodoItem[];
  timeEstimate?: string;
}

export interface AgendaItem {
  id: string;
  title: string;
  sections: TodoSection[];
  timeEstimate: string;
}