'use client';

import { useState } from 'react';
import {
  DndContext,
  DragEndEvent,
  DragOverlay,
  DragStartEvent,
  PointerSensor,
  useSensor,
  useSensors,
  closestCorners,
  useDraggable,
  useDroppable,
} from '@dnd-kit/core';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Plus, GripVertical } from 'lucide-react';

type Task = {
  id: string;
  title: string;
  description: string;
};

type Column = {
  id: string;
  title: string;
  tasks: Task[];
};

const initialColumns: Column[] = [
  {
    id: 'todo',
    title: 'To Do',
    tasks: [
      { id: '1', title: 'Design Homepage', description: 'Create wireframes and mockups' },
      { id: '2', title: 'Setup Database', description: 'Configure PostgreSQL' },
    ],
  },
  {
    id: 'in-progress',
    title: 'In Progress',
    tasks: [
      { id: '3', title: 'Build API', description: 'REST API endpoints' },
    ],
  },
  {
    id: 'done',
    title: 'Done',
    tasks: [
      { id: '4', title: 'Project Setup', description: 'Initialize repository' },
    ],
  },
];

export default function KanbanBoard() {
  const [columns, setColumns] = useState<Column[]>(initialColumns);
  const [activeTask, setActiveTask] = useState<Task | null>(null);
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [addingToColumn, setAddingToColumn] = useState<string | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    })
  );

  const handleDragStart = (event: DragStartEvent) => {
    const { active } = event;
    const task = columns
      .flatMap((col) => col.tasks)
      .find((t) => t.id === active.id);
    setActiveTask(task || null);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    setActiveTask(null);

    if (!over) return;

    const taskId = active.id as string;
    const targetColumnId = over.id as string;

    setColumns((prevColumns) => {
      const newColumns = prevColumns.map(col => ({
        ...col,
        tasks: [...col.tasks]
      }));

      let movedTask: Task | null = null;

      // Remove task from source column
      newColumns.forEach((column) => {
        const taskIndex = column.tasks.findIndex((task) => task.id === taskId);
        if (taskIndex !== -1) {
          movedTask = column.tasks[taskIndex];
          column.tasks.splice(taskIndex, 1);
        }
      });

      // Add task to target column
      if (movedTask) {
        const targetColumn = newColumns.find((col) => col.id === targetColumnId);
        if (targetColumn) {
          targetColumn.tasks.push(movedTask);
        }
      }

      return newColumns;
    });
  };

  const addTask = (columnId: string) => {
    if (!newTaskTitle.trim()) return;

    const newTask: Task = {
      id: Date.now().toString(),
      title: newTaskTitle,
      description: '',
    };

    setColumns((prevColumns) =>
      prevColumns.map((col) =>
        col.id === columnId
          ? { ...col, tasks: [...col.tasks, newTask] }
          : col
      )
    );

    setNewTaskTitle('');
    setAddingToColumn(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-2">
            Kanban Board
          </h1>
          <p className="text-slate-600 dark:text-slate-400">
            Drag and drop tasks between columns to update their status
          </p>
        </div>

        <DndContext
          sensors={sensors}
          collisionDetection={closestCorners}
          onDragStart={handleDragStart}
          onDragEnd={handleDragEnd}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {columns.map((column) => (
              <ColumnComponent
                key={column.id}
                column={column}
                addingToColumn={addingToColumn}
                setAddingToColumn={setAddingToColumn}
                newTaskTitle={newTaskTitle}
                setNewTaskTitle={setNewTaskTitle}
                addTask={addTask}
              />
            ))}
          </div>

          <DragOverlay>
            {activeTask ? (
              <div className="bg-slate-50 dark:bg-slate-700 border-2 border-slate-300 dark:border-slate-500 rounded-lg p-3 cursor-grabbing rotate-3 shadow-2xl opacity-90">
                <div className="flex items-start gap-2">
                  <GripVertical className="h-4 w-4 text-slate-400 mt-1 flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium text-slate-900 dark:text-white mb-1">
                      {activeTask.title}
                    </h3>
                    {activeTask.description && (
                      <p className="text-sm text-slate-600 dark:text-slate-400">
                        {activeTask.description}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            ) : null}
          </DragOverlay>
        </DndContext>
      </div>
    </div>
  );
}

function ColumnComponent({
  column,
  addingToColumn,
  setAddingToColumn,
  newTaskTitle,
  setNewTaskTitle,
  addTask,
}: {
  column: Column;
  addingToColumn: string | null;
  setAddingToColumn: (id: string | null) => void;
  newTaskTitle: string;
  setNewTaskTitle: (title: string) => void;
  addTask: (columnId: string) => void;
}) {
  const { setNodeRef } = useDroppable({
    id: column.id,
  });

  return (
    <div
      ref={setNodeRef}
      className="bg-white dark:bg-slate-800 rounded-lg shadow-lg p-4 min-h-[500px] flex flex-col"
    >
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
          {column.title}
        </h2>
        <span className="bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 text-sm font-medium px-2.5 py-0.5 rounded-full">
          {column.tasks.length}
        </span>
      </div>

      <div className="space-y-3 mb-4 flex-1">
        {column.tasks.map((task) => (
          <TaskCard key={task.id} task={task} />
        ))}
      </div>

      {addingToColumn === column.id ? (
        <div className="space-y-2">
          <Input
            placeholder="Task title..."
            value={newTaskTitle}
            onChange={(e) => setNewTaskTitle(e.target.value)}
            onKeyPress={(e) => {
              if (e.key === 'Enter') addTask(column.id);
            }}
            autoFocus
          />
          <div className="flex gap-2">
            <Button
              size="sm"
              onClick={() => addTask(column.id)}
              className="flex-1"
            >
              Add
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={() => {
                setAddingToColumn(null);
                setNewTaskTitle('');
              }}
            >
              Cancel
            </Button>
          </div>
        </div>
      ) : (
        <Button
          variant="ghost"
          className="w-full justify-start text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700"
          onClick={() => setAddingToColumn(column.id)}
        >
          <Plus className="mr-2 h-4 w-4" />
          Add Task
        </Button>
      )}
    </div>
  );
}

function TaskCard({ task }: { task: Task }) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: task.id,
  });

  const style = transform
    ? {
        transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
        opacity: isDragging ? 0.5 : 1,
      }
    : undefined;

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      className="bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg p-3 cursor-grab active:cursor-grabbing hover:shadow-md transition-shadow touch-none"
    >
      <div className="flex items-start gap-2">
        <GripVertical className="h-4 w-4 text-slate-400 mt-1 flex-shrink-0" />
        <div className="flex-1 min-w-0">
          <h3 className="font-medium text-slate-900 dark:text-white mb-1">
            {task.title}
          </h3>
          {task.description && (
            <p className="text-sm text-slate-600 dark:text-slate-400 line-clamp-2">
              {task.description}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
