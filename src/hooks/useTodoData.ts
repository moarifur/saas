import { useState, useCallback } from "react";
import { AgendaItem, TodoItem } from "@/types/todo";
import { meetingData, preparationItems, materialsItems, successMetrics } from "@/data/meetingData";

export const useTodoData = () => {
  const [agendaItems, setAgendaItems] = useState<AgendaItem[]>(meetingData);
  const [customTodos, setCustomTodos] = useState<TodoItem[]>([]);
  const [preparation, setPreparation] = useState(preparationItems);
  const [materials, setMaterials] = useState(materialsItems);
  const [metrics, setMetrics] = useState(successMetrics);

  const toggleItem = useCallback((itemId: string) => {
    // Check if it's in agenda items
    setAgendaItems(prevItems => 
      prevItems.map(agendaItem => ({
        ...agendaItem,
        sections: agendaItem.sections.map(section => ({
          ...section,
          items: section.items.map(item => 
            item.id === itemId ? { ...item, completed: !item.completed } : item
          )
        }))
      }))
    );

    // Check if it's in custom todos
    setCustomTodos(prevTodos => 
      prevTodos.map(todo => 
        todo.id === itemId ? { ...todo, completed: !todo.completed } : todo
      )
    );

    // Check if it's in preparation items
    setPreparation(prevItems => 
      prevItems.map(item => 
        item.id === itemId ? { ...item, completed: !item.completed } : item
      )
    );

    // Check if it's in materials items
    setMaterials(prevItems => 
      prevItems.map(item => 
        item.id === itemId ? { ...item, completed: !item.completed } : item
      )
    );

    // Check if it's in success metrics
    setMetrics(prevItems => 
      prevItems.map(item => 
        item.id === itemId ? { ...item, completed: !item.completed } : item
      )
    );
  }, []);

  const addCustomTodo = useCallback((text: string) => {
    const newTodo: TodoItem = {
      id: `custom-${Date.now()}`,
      text,
      completed: false,
      isCustom: true
    };
    setCustomTodos(prev => [...prev, newTodo]);
  }, []);

  const updateItemNotes = useCallback((itemId: string, notes: string) => {
    // Check agenda items
    setAgendaItems(prevItems => 
      prevItems.map(agendaItem => ({
        ...agendaItem,
        sections: agendaItem.sections.map(section => ({
          ...section,
          items: section.items.map(item => 
            item.id === itemId ? { ...item, notes } : item
          )
        }))
      }))
    );

    // Check custom todos
    setCustomTodos(prevTodos => 
      prevTodos.map(todo => 
        todo.id === itemId ? { ...todo, notes } : todo
      )
    );

    // Check preparation items
    setPreparation(prevItems => 
      prevItems.map(item => 
        item.id === itemId ? { ...item, notes } : item
      )
    );

    // Check materials items
    setMaterials(prevItems => 
      prevItems.map(item => 
        item.id === itemId ? { ...item, notes } : item
      )
    );

    // Check success metrics
    setMetrics(prevItems => 
      prevItems.map(item => 
        item.id === itemId ? { ...item, notes } : item
      )
    );
  }, []);

  const deleteCustomTodo = useCallback((itemId: string) => {
    setCustomTodos(prev => prev.filter(todo => todo.id !== itemId));
  }, []);

  // Calculate totals
  const getAllItems = useCallback(() => {
    const agendaItemsFlat = agendaItems.flatMap(agenda => 
      agenda.sections.flatMap(section => section.items)
    );
    return [...agendaItemsFlat, ...customTodos, ...preparation, ...materials, ...metrics];
  }, [agendaItems, customTodos, preparation, materials, metrics]);

  const totalItems = getAllItems().length;
  const completedItems = getAllItems().filter(item => item.completed).length;

  return {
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
  };
};