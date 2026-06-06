"use client";

import React, { useState } from "react";
import {
  DndContext,
  DragEndEvent,
  DragOverlay,
  DragStartEvent,
  PointerSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import { SortableContext, useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import api from "@/lib/api";

interface Application {
  id: number;
  company: string;
  role: string;
  status: string;
  applied_date: string | null;
  match_score: number | null;
  notes: string | null;
  interview_date: string | null;
}

interface KanbanBoardProps {
  applications: Application[];
  onUpdate: () => void;
}

const COLUMNS = [
  { id: "applied", label: "Applied", color: "#00FFFF" },
  { id: "interviewing", label: "Interviewing", color: "#FFB800" },
  { id: "offer", label: "Offer", color: "#00E5A0" },
  { id: "rejected", label: "Rejected", color: "#FF4D6D" },
];

function ApplicationCard({
  app,
  isDragging,
}: {
  app: Application;
  isDragging?: boolean;
}) {
  const getScoreColor = (score: number | null) => {
    if (!score) return "#8888A0";
    if (score >= 70) return "#00E5A0";
    if (score >= 40) return "#FFB800";
    return "#FF4D6D";
  };

  return (
    <div
      className={`bg-card border border-border rounded-lg p-4 ${
        isDragging ? "opacity-50 rotate-2" : ""
      }`}
    >
      <div className="flex items-start justify-between mb-2">
        <div className="flex-1">
          <h4 className="font-heading font-bold mb-1">{app.role}</h4>
          <p className="text-sm text-textSecondary">{app.company}</p>
        </div>
        {app.match_score !== null && (
          <div
            className="w-10 h-10 rounded-full flex items-center justify-center font-mono text-sm font-bold"
            style={{
              backgroundColor: `${getScoreColor(app.match_score)}20`,
              color: getScoreColor(app.match_score),
            }}
          >
            {app.match_score}
          </div>
        )}
      </div>

      {app.applied_date && (
        <p className="text-xs text-textSecondary mb-2">
          📅 {new Date(app.applied_date).toLocaleDateString()}
        </p>
      )}

      {app.interview_date && (
        <p className="text-xs text-warning mb-2">
          🎯 Interview: {new Date(app.interview_date).toLocaleDateString()}
        </p>
      )}

      {app.notes && (
        <p className="text-xs text-textSecondary line-clamp-2 mt-2">
          {app.notes}
        </p>
      )}
    </div>
  );
}

function SortableCard({ app }: { app: Application }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } =
    useSortable({ id: app.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div ref={setNodeRef} style={style} {...attributes} {...listeners}>
      <ApplicationCard app={app} isDragging={isDragging} />
    </div>
  );
}

export default function KanbanBoard({ applications, onUpdate }: KanbanBoardProps) {
  const [activeId, setActiveId] = useState<number | null>(null);
  const [updating, setUpdating] = useState(false);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    })
  );

  const handleDragStart = (event: DragStartEvent) => {
    setActiveId(event.active.id as number);
  };

  const handleDragEnd = async (event: DragEndEvent) => {
    const { active, over } = event;
    setActiveId(null);

    if (!over) return;

    const appId = active.id as number;
    const newStatus = over.id as string;

    // Find the app being dragged
    const app = applications.find((a) => a.id === appId);
    if (!app || app.status === newStatus) return;

    // Update status via API
    setUpdating(true);
    try {
      const response = await api.put(`/api/tracker/applications/${appId}`, {
        status: newStatus,
      });

      if (response.data.success) {
        onUpdate();
      } else {
        alert(response.data.error);
      }
    } catch (error: any) {
      alert(error.response?.data?.error || "Failed to update application");
    } finally {
      setUpdating(false);
    }
  };

  const getColumnApps = (columnId: string) => {
    return applications.filter((app) => app.status === columnId);
  };

  const activeApp = activeId
    ? applications.find((app) => app.id === activeId)
    : null;

  return (
    <DndContext
      sensors={sensors}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {COLUMNS.map((column) => {
          const columnApps = getColumnApps(column.id);
          return (
            <div key={column.id} className="flex flex-col">
              {/* Column Header */}
              <div
                className="card p-4 mb-4"
                style={{ borderTopColor: column.color, borderTopWidth: "3px" }}
              >
                <h3 className="font-heading font-bold text-lg mb-1">
                  {column.label}
                </h3>
                <p className="text-textSecondary text-sm">
                  {columnApps.length} application{columnApps.length !== 1 ? "s" : ""}
                </p>
              </div>

              {/* Column Cards */}
              <SortableContext id={column.id} items={columnApps.map((a) => a.id)}>
                <div className="flex-1 space-y-3 min-h-[200px]">
                  {columnApps.map((app) => (
                    <SortableCard key={app.id} app={app} />
                  ))}

                  {columnApps.length === 0 && (
                    <div className="card p-6 text-center border-dashed">
                      <p className="text-textSecondary text-sm">
                        Drag cards here
                      </p>
                    </div>
                  )}
                </div>
              </SortableContext>
            </div>
          );
        })}
      </div>

      {/* Drag Overlay */}
      <DragOverlay>
        {activeApp ? <ApplicationCard app={activeApp} isDragging /> : null}
      </DragOverlay>

      {/* Updating Indicator */}
      {updating && (
        <div className="fixed bottom-4 right-4 card p-4 border border-accent">
          <p className="text-sm">Updating...</p>
        </div>
      )}
    </DndContext>
  );
}
