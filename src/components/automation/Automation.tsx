import React, { useState } from 'react';
import { 
  Plus, 
  MessageSquare, 
  ArrowRight, 
  Mail, 
  Users, 
  Tag, 
  Trash2, 
  Copy,
  Zap,
  ChevronLeft,
  Settings,
  Play,
  GripVertical
} from 'lucide-react';
import { cn } from '../../lib/utils';
import { motion, AnimatePresence } from 'motion/react';
import { Workflow, WorkflowStep, WorkflowStepType } from '../../types';
import {
  DndContext, 
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragOverlay,
  defaultDropAnimationSideEffects,
  DragStartEvent,
  DragOverEvent,
  DragEndEvent,
  useDroppable,
  pointerWithin,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
  useSortable,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { useDraggable } from '@dnd-kit/core';

const ICON_MAP: Record<string, any> = {
  MessageSquare,
  Mail,
  Users,
  Tag,
  Zap
};

interface StepTemplate {
  type: WorkflowStepType;
  label: string;
  sub: string;
  iconName: string;
  color: string;
}

const STEP_TEMPLATES: StepTemplate[] = [
  { type: 'trigger', label: 'Inbound Message', sub: 'On message received', iconName: 'MessageSquare', color: 'text-blue-600 bg-blue-50' },
  { type: 'trigger', label: 'New Ticket', sub: 'On ticket creation', iconName: 'Tag', color: 'text-indigo-600 bg-indigo-50' },
  { type: 'condition', label: 'Identify Value', sub: 'High Priority Check', iconName: 'Users', color: 'text-purple-600 bg-purple-50' },
  { type: 'action', label: 'Auto-Assign', sub: 'Route to team', iconName: 'Tag', color: 'text-amber-600 bg-amber-50' },
  { type: 'action', label: 'AI Sentiment', sub: 'Analyze tone', iconName: 'Zap', color: 'text-indigo-600 bg-indigo-50' },
  { type: 'action', label: 'Send Email', sub: 'Auto-reply draft', iconName: 'Mail', color: 'text-emerald-600 bg-emerald-50' },
];

interface AutomationProps {
  workflows: Workflow[];
  setWorkflows: React.Dispatch<React.SetStateAction<Workflow[]>>;
}

// Draggable Sidebar Item
const DraggableSidebarItem = (props: { template: StepTemplate; key?: React.Key }) => {
  const { template } = props;
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id: `template-${template.label}`,
    data: { template }
  });

  const Icon = ICON_MAP[template.iconName] || Zap;

  return (
    <div
      ref={setNodeRef}
      {...attributes}
      {...listeners}
      className={cn(
        "p-3 rounded-xl border border-gray-100 bg-white flex items-center gap-3 cursor-grab active:cursor-grabbing hover:border-primary/30 hover:shadow-sm transition-all group",
        isDragging && "opacity-50 border-primary"
      )}
    >
      <div className={cn("w-10 h-10 rounded-lg flex items-center justify-center shrink-0", template.color)}>
        <Icon size={20} />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{template.type}</p>
        <h4 className="font-bold text-gray-900 text-xs truncate">{template.label}</h4>
      </div>
      <GripVertical size={14} className="text-gray-300 group-hover:text-gray-400" />
    </div>
  );
}

// Sortable Canvas Item
const SortableStepItem = (props: { step: WorkflowStep; onDelete: (id: string) => void; isLast: boolean; key?: React.Key }) => {
  const { step, onDelete, isLast } = props;
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging
  } = useSortable({ id: step.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const Icon = ICON_MAP[step.iconName] || Zap;

  return (
    <div ref={setNodeRef} style={style} className="flex flex-col items-center">
      <div 
        className={cn(
          "w-[360px] bg-white border border-gray-100 rounded-2xl shadow-lg p-6 group hover:border-primary/30 transition-all relative flex items-center gap-4",
          isDragging && "opacity-50 z-50 border-primary shadow-2xl"
        )}
      >
        <div {...attributes} {...listeners} className="cursor-grab active:cursor-grabbing text-gray-300 hover:text-gray-500">
           <GripVertical size={20} />
        </div>
        <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 shadow-sm", step.color)}>
          <Icon size={28} />
        </div>
        <div className="flex-1">
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">{step.type}</p>
          <h4 className="font-bold text-gray-900 text-base">{step.label}</h4>
          <p className="text-xs text-gray-500 italic truncate">{step.sub}</p>
        </div>
        <div className="opacity-0 group-hover:opacity-100 transition-opacity flex flex-col gap-1.5 ml-2">
          <button className="p-1.5 text-gray-300 hover:text-gray-600 bg-gray-50 rounded-lg"><Copy size={16} /></button>
          <button 
            onClick={(e) => {
              e.stopPropagation();
              onDelete(step.id);
            }}
            className="p-1.5 text-gray-300 hover:text-red-500 bg-red-50/0 hover:bg-red-50 rounded-lg"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>
      {!isLast && (
        <div className="flex flex-col items-center gap-1.5 h-20 -my-2 relative z-0">
          <div className="w-0.5 flex-1 bg-gray-100" />
          <ArrowRight className="rotate-90 text-gray-200" size={20} />
          <div className="w-0.5 flex-1 bg-gray-100" />
        </div>
      )}
    </div>
  );
}

// Droppable Canvas Wrapper
const DroppableCanvas = ({ children, id, activeDragId }: { children: React.ReactNode, id: string, activeDragId: string | null }) => {
  const { setNodeRef, isOver } = useDroppable({ id });
  
  return (
    <div 
      ref={setNodeRef} 
      className={cn(
        "space-y-6 flex flex-col items-center relative z-10 w-full mb-12 min-h-[500px] transition-colors rounded-2xl",
        isOver && activeDragId?.toString().startsWith('template-') && "bg-primary/5 ring-2 ring-primary/20 ring-dashed"
      )}
    >
      {children}
    </div>
  );
};

export default function Automation({ workflows, setWorkflows }: AutomationProps) {
  const [view, setView] = useState<'list' | 'builder'>('list');
  const [activeWorkflowId, setActiveWorkflowId] = useState<string | null>(null);
  const [activeDragId, setActiveDragId] = useState<string | null>(null);

  const activeWorkflow = workflows.find(w => w.id === activeWorkflowId);

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleNewWorkflow = () => {
    const newId = Math.random().toString(36).substr(2, 9);
    const newWorkflow: Workflow = {
      id: newId,
      name: 'New Automated Workflow',
      description: 'Define trigger and actions for this workflow',
      isActive: true,
      updatedAt: 'Just now',
      steps: []
    };
    setWorkflows([newWorkflow, ...workflows]);
    setActiveWorkflowId(newId);
    setView('builder');
  };

  const handleEditWorkflow = (id: string) => {
    setActiveWorkflowId(id);
    setView('builder');
  };

  const handleDeleteWorkflow = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setWorkflows(workflows.filter(w => w.id !== id));
  };

  const handleDeleteStep = (stepId: string) => {
    setWorkflows(prev => prev.map(w => 
      w.id === activeWorkflowId 
        ? { ...w, steps: w.steps.filter(s => s.id !== stepId) }
        : w
    ));
  };

  const handleDragStart = (event: DragStartEvent) => {
    setActiveDragId(event.active.id as string);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    setActiveDragId(null);

    if (!over || !activeWorkflowId) return;

    // Logic for adding new step dropped from sidebar
    if (active.id.toString().startsWith('template-')) {
      const template = active.data.current?.template as StepTemplate;
      if (!template) return;

      const newStep: WorkflowStep = {
        id: Math.random().toString(36).substr(2, 9),
        ...template
      };

      setWorkflows(prev => prev.map(w => {
        if (w.id !== activeWorkflowId) return w;
        
        // If dropped over a specific step, insert there, otherwise append
        const filteredSteps = [...w.steps];
        const overId = over.id.toString();
        
        if (overId === 'canvas-droppable') {
          filteredSteps.push(newStep);
        } else {
          const overIndex = filteredSteps.findIndex(s => s.id === overId);
          if (overIndex !== -1) {
            filteredSteps.splice(overIndex + 1, 0, newStep);
          } else {
            filteredSteps.push(newStep);
          }
        }

        return { ...w, steps: filteredSteps };
      }));
      return;
    }

    // Logic for reordering
    if (active.id !== over.id) {
       setWorkflows(prev => prev.map(w => {
         if (w.id !== activeWorkflowId) return w;
         
         const oldIndex = w.steps.findIndex(s => s.id === active.id);
         const newIndex = w.steps.findIndex(s => s.id === over.id);
         
         return {
           ...w,
           steps: arrayMove(w.steps, oldIndex, newIndex)
         };
       }));
    }
  };

  if (view === 'list') {
    return (
      <div className="flex-1 bg-[#FBFBFB] p-8 overflow-y-auto scrollbar-hide">
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-gray-900">Automation Builder</h1>
              <p className="text-sm text-gray-500 font-medium italic">Create visual workflows to automate ticket routing and replies</p>
            </div>
            <button 
              onClick={handleNewWorkflow}
              className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg text-sm font-semibold shadow-lg shadow-primary/20 hover:shadow-primary/30 active:scale-95 transition-all"
            >
              <Plus size={16} /> New Workflow
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4">
            <AnimatePresence mode="popLayout">
              {workflows.map(workflow => (
                <motion.div
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  key={workflow.id}
                  onClick={() => handleEditWorkflow(workflow.id)}
                  className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all group cursor-pointer"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-4">
                      <div className={cn(
                        "w-12 h-12 rounded-xl flex items-center justify-center shrink-0",
                        workflow.isActive ? "bg-emerald-50 text-emerald-600" : "bg-gray-50 text-gray-400"
                      )}>
                        <Zap size={24} />
                      </div>
                      <div>
                        <h3 className="font-bold text-gray-900">{workflow.name}</h3>
                        <p className="text-sm text-gray-500 italic">{workflow.description}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button 
                        onClick={(e) => { e.stopPropagation(); handleEditWorkflow(workflow.id); }}
                        className="p-2 text-gray-400 hover:text-primary hover:bg-primary/5 rounded-lg transition-colors"
                      >
                        <Settings size={18} />
                      </button>
                      <button 
                        onClick={(e) => handleDeleteWorkflow(workflow.id, e)}
                        className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>
                  
                  <div className="mt-6 flex items-center justify-between pt-6 border-t border-gray-50">
                     <div className="flex items-center gap-4 text-xs font-medium text-gray-400 uppercase tracking-wider">
                       <span>{workflow.steps.length} Steps</span>
                       <span className="w-1 h-1 bg-gray-200 rounded-full" />
                       <span>Updated {workflow.updatedAt}</span>
                     </div>
                     <div className="flex items-center gap-3">
                       <span className={cn(
                         "px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider",
                         workflow.isActive ? "bg-emerald-50 text-emerald-600" : "bg-gray-100 text-gray-500"
                       )}>
                         {workflow.isActive ? 'Active' : 'Draft'}
                       </span>
                       <button 
                         className="flex items-center gap-1.5 text-sm font-bold text-primary hover:underline"
                       >
                         Edit Builder <ArrowRight size={14} />
                       </button>
                     </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>
    );
  }

  // BUILDER VIEW
  return (
    <DndContext 
      sensors={sensors}
      collisionDetection={pointerWithin}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
    >
      <div className="flex-1 bg-[#FBFBFB] flex flex-col overflow-hidden">
        {/* Builder Top Bar */}
        <div className="h-[72px] bg-white border-b border-gray-100 px-8 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setView('list')}
              className="p-2 -ml-2 text-gray-400 hover:text-gray-900 hover:bg-gray-50 rounded-xl transition-all font-bold flex items-center gap-1"
            >
              <ChevronLeft size={20} /> <span className="text-sm">Back to List</span>
            </button>
            <div className="w-px h-6 bg-gray-100 mx-2" />
            <div>
              <h2 className="text-base font-bold text-gray-900">{activeWorkflow?.name}</h2>
              <p className="text-xs text-gray-400 font-medium italic">{activeWorkflow?.description}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
             <button 
               onClick={() => setView('list')}
               className="px-4 py-2 text-sm font-bold text-gray-500 hover:text-gray-900 transition-colors"
             >
               Discard
             </button>
             <button 
               onClick={() => setView('list')}
               className="px-5 py-2 bg-primary text-white rounded-xl text-sm font-bold shadow-lg shadow-primary/20 hover:bg-primary-dark transition-all active:scale-95"
             >
               Save Changes
             </button>
          </div>
        </div>

        <div className="flex-1 flex overflow-hidden">
          {/* Sidebar Library */}
          <aside className="w-[300px] border-r border-gray-100 bg-white p-6 flex flex-col gap-6 shrink-0 overflow-y-auto scrollbar-hide">
            <div className="space-y-4">
              <h3 className="text-[11px] font-bold text-gray-400 uppercase tracking-widest px-1">Triggers</h3>
              <div className="space-y-2">
                 {STEP_TEMPLATES.filter(t => t.type === 'trigger').map(template => (
                   <DraggableSidebarItem key={template.label} template={template} />
                 ))}
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-[11px] font-bold text-gray-400 uppercase tracking-widest px-1">Conditions</h3>
              <div className="space-y-2">
                 {STEP_TEMPLATES.filter(t => t.type === 'condition').map(template => (
                   <DraggableSidebarItem key={template.label} template={template} />
                 ))}
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-[11px] font-bold text-gray-400 uppercase tracking-widest px-1">Actions</h3>
              <div className="space-y-2">
                 {STEP_TEMPLATES.filter(t => t.type === 'action').map(template => (
                   <DraggableSidebarItem key={template.label} template={template} />
                 ))}
              </div>
            </div>

            <div className="mt-auto p-4 bg-gray-50 rounded-xl border border-dashed border-gray-200">
               <div className="flex items-center gap-2 mb-2">
                 <Zap size={14} className="text-primary" />
                 <h4 className="text-[11px] font-bold text-gray-900 uppercase">Tip</h4>
               </div>
               <p className="text-[11px] text-gray-500 italic leading-relaxed">
                 Drag and drop elements onto the canvas to build your automated workflow.
               </p>
            </div>
          </aside>

      <div className="flex-1 overflow-y-auto p-12 scrollbar-hide bg-[#f8fafc]">
        <div className="max-w-4xl mx-auto flex flex-col items-center">
          <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-12 w-full min-h-[600px] flex flex-col items-center relative overflow-hidden">
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
              style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '24px 24px' }} 
            />

            <DroppableCanvas id="canvas-droppable" activeDragId={activeDragId}>
              <SortableContext 
                items={activeWorkflow?.steps.map(s => s.id) || []}
                strategy={verticalListSortingStrategy}
              >
                {activeWorkflow?.steps.length === 0 ? (
                  <div className="text-center py-24 w-full">
                    <div className="w-24 h-24 bg-gray-50 rounded-[2rem] flex items-center justify-center text-gray-300 mx-auto mb-8 border-2 border-dashed border-gray-200">
                      <Plus size={48} />
                    </div>
                    <h3 className="font-bold text-gray-400 text-xl">Drag Steps Here</h3>
                    <p className="text-sm text-gray-300 italic max-w-[200px] mx-auto mt-4">Drop your first trigger to start building</p>
                  </div>
                ) : (
                  activeWorkflow?.steps.map((step, idx) => (
                    <SortableStepItem 
                      key={step.id} 
                      step={step} 
                      onDelete={handleDeleteStep}
                      isLast={idx === activeWorkflow.steps.length - 1}
                    />
                  ))
                )}
              </SortableContext>
            </DroppableCanvas>
          </div>
        </div>
      </div>
        </div>
      </div>

      <DragOverlay dropAnimation={{
          sideEffects: defaultDropAnimationSideEffects({
            styles: {
              active: {
                opacity: '0.4',
              },
            },
          }),
        }}>
        {activeDragId ? (
          activeDragId.toString().startsWith('template-') ? (
            <div className="w-[250px] p-4 bg-white border-2 border-primary rounded-xl shadow-2xl flex items-center gap-3 cursor-grabbing opacity-90 scale-105 transition-transform">
               <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center text-primary">
                  <Zap size={20} />
               </div>
               <div className="flex-1">
                  <h4 className="font-bold text-gray-900 text-sm">{activeDragId.replace('template-', '')}</h4>
               </div>
            </div>
          ) : (
            <div className="w-[360px] bg-white border-2 border-primary rounded-2xl shadow-2xl p-6 flex items-center gap-4 cursor-grabbing opacity-90 scale-105 transition-transform">
              <GripVertical size={20} className="text-primary" />
              <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center text-primary">
                <Zap size={28} />
              </div>
              <div className="flex-1">
                 <h4 className="font-bold text-gray-900 text-base">Moving Step</h4>
              </div>
            </div>
          )
        ) : null}
      </DragOverlay>
    </DndContext>
  );
}
