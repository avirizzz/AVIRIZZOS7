import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { useGameData } from "@/lib/stores/useGameData";
import { useAudio } from "@/lib/stores/useAudio";
import { Plus, Trash2, Check, Calendar, Clock, ChevronLeft, ChevronRight, BookOpen, Star, ChevronDown, ChevronUp } from "lucide-react";

export default function TimetableSection() {
  const { timetable, addScheduleItem, removeScheduleItem, completeScheduleItem, savedTasks, addSavedTask, removeSavedTask } = useGameData();
  const { playSuccess } = useAudio();
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [selectedHour, setSelectedHour] = useState<number | null>(null);
  const [newTaskTitle, setNewTaskTitle] = useState("");
  const [showAddForm, setShowAddForm] = useState(false);
  const [showSavedTasks, setShowSavedTasks] = useState(false);
  const [newSavedTaskTitle, setNewSavedTaskTitle] = useState("");
  const [newSavedTaskCategory, setNewSavedTaskCategory] = useState("");
  const [showSavedTaskForm, setShowSavedTaskForm] = useState(false);

  const handleAddTask = () => {
    if (newTaskTitle.trim() && selectedHour !== null) {
      const timeString = `${selectedHour.toString().padStart(2, '0')}:00`;
      // Use a date-specific identifier instead of day names
      addScheduleItem({
        title: newTaskTitle.trim(),
        time: timeString,
        type: "date-specific",
        day: selectedDate.toDateString() // Store exact date instead of day name
      });
      setNewTaskTitle("");
      setSelectedHour(null);
      setShowAddForm(false);
      playSuccess();
    }
  };

  const handleAddSavedTask = () => {
    if (newSavedTaskTitle.trim()) {
      addSavedTask({
        title: newSavedTaskTitle.trim(),
        category: newSavedTaskCategory.trim() || undefined
      });
      setNewSavedTaskTitle("");
      setNewSavedTaskCategory("");
      playSuccess();
    }
  };

  const handleSelectSavedTask = (savedTask: any) => {
    setNewTaskTitle(savedTask.title);
  };

  const groupedSavedTasks = savedTasks.reduce((groups: Record<string, any[]>, task) => {
    const category = task.category || 'General';
    if (!groups[category]) groups[category] = [];
    groups[category].push(task);
    return groups;
  }, {});

  const handleComplete = (itemId: string) => {
    completeScheduleItem(itemId);
    playSuccess();
  };

  const navigateDate = (direction: 'prev' | 'next') => {
    const newDate = new Date(selectedDate);
    newDate.setDate(newDate.getDate() + (direction === 'next' ? 1 : -1));
    setSelectedDate(newDate);
  };

  const isToday = (date: Date) => {
    const today = new Date();
    return date.toDateString() === today.toDateString();
  };

  const getTasksForHour = (hour: number) => {
    const timeString = `${hour.toString().padStart(2, '0')}:00`;
    const dayName = selectedDate.toLocaleDateString('en-US', { weekday: 'long' }).toLowerCase();
    const dateString = selectedDate.toDateString();
    
    return timetable.filter(item => {
      const itemHour = parseInt(item.time.split(':')[0]);
      return itemHour === hour && (
        item.type === 'daily' || 
        item.type === 'date-specific' && item.day === dateString ||
        item.day === dayName
      );
    });
  };

  const isHourCompleted = (hour: number) => {
    const tasks = getTasksForHour(hour);
    if (tasks.length === 0) return false;
    
    const selectedDateString = selectedDate.toDateString();
    return tasks.every(task => 
      task.completions.some(completion => 
        new Date(completion).toDateString() === selectedDateString
      )
    );
  };

  const getHourCompletionStatus = (hour: number) => {
    const tasks = getTasksForHour(hour);
    if (tasks.length === 0) return { completed: 0, total: 0 };
    
    const selectedDateString = selectedDate.toDateString();
    const completed = tasks.filter(task => 
      task.completions.some(completion => 
        new Date(completion).toDateString() === selectedDateString
      )
    ).length;
    
    return { completed, total: tasks.length };
  };

  // Calculate completion stats for selected date
  const dayName = selectedDate.toLocaleDateString('en-US', { weekday: 'long' }).toLowerCase();
  const dateString = selectedDate.toDateString();
  const dayItems = timetable.filter(item => 
    item.type === 'daily' || 
    item.type === 'date-specific' && item.day === dateString ||
    item.day === dayName
  );

  const completedItems = dayItems.filter(item => {
    const dateString = selectedDate.toDateString();
    return item.completions.some(completion => 
      new Date(completion).toDateString() === dateString
    );
  });

  const completionRate = dayItems.length > 0 ? (completedItems.length / dayItems.length) * 100 : 0;
  
  // Calculate hourly completion stats
  const hoursWithTasks = Array.from({length: 24}, (_, i) => i).filter(hour => getTasksForHour(hour).length > 0);
  const completedHours = hoursWithTasks.filter(hour => isHourCompleted(hour));
  const hourlyCompletionRate = hoursWithTasks.length > 0 ? (completedHours.length / hoursWithTasks.length) * 100 : 0;

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-3 mb-6">
        <Calendar className="h-6 w-6 text-yellow-400" />
        <h2 className="text-2xl font-bold text-white">24-Hour Schedule</h2>
      </div>

      {/* Date Navigation */}
      <Card className="bg-black/20 backdrop-blur-sm border-blue-500/30">
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <Button 
              onClick={() => navigateDate('prev')}
              variant="outline"
              size="sm"
              className="border-gray-600 text-white hover:bg-gray-700"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <div className="text-center">
              <div className="text-xl font-bold text-white">
                {selectedDate.toLocaleDateString('en-US', { 
                  weekday: 'long', 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric' 
                })}
              </div>
              {isToday(selectedDate) && (
                <Badge className="bg-blue-600/50 text-white mt-1">Today</Badge>
              )}
            </div>
            <Button 
              onClick={() => navigateDate('next')}
              variant="outline"
              size="sm"
              className="border-gray-600 text-white hover:bg-gray-700"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Progress Overview */}
      <Card className="bg-gradient-to-r from-yellow-600/20 to-orange-600/20 border-yellow-500/30 backdrop-blur-sm">
        <CardContent className="p-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-2xl font-bold text-white">
                {completedItems.length}/{dayItems.length}
              </div>
              <div className="text-sm text-gray-300">Tasks Completed</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-white">
                {completedHours.length}/{hoursWithTasks.length}
              </div>
              <div className="text-sm text-gray-300">Hours Completed</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-white">
                {hourlyCompletionRate.toFixed(0)}%
              </div>
              <div className="text-sm text-gray-300">Completion Rate</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* 24-Hour Grid */}
      <Card className="bg-black/20 backdrop-blur-sm border-gray-500/30">
        <CardHeader>
          <CardTitle className="text-white flex items-center justify-between">
            <span>Daily Schedule</span>
            <Button
              onClick={() => setShowAddForm(!showAddForm)}
              size="sm"
              className="bg-blue-600 hover:bg-blue-700 text-white"
            >
              <Plus className="h-4 w-4 mr-1" />
              Add Task
            </Button>
          </CardTitle>
        </CardHeader>
        <CardContent>
          {/* Add Task Form */}
          {showAddForm && (
            <div className="mb-6 p-4 bg-gray-800/50 rounded-lg border border-gray-600">
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-semibold text-white">Add Task</h3>
                  <Button
                    onClick={() => setShowSavedTasks(!showSavedTasks)}
                    variant="outline"
                    size="sm"
                    className="border-gray-600 text-white hover:bg-gray-700"
                  >
                    <BookOpen className="h-4 w-4 mr-1" />
                    Saved Tasks
                  </Button>
                </div>
                
                {/* Saved Tasks Quick Selection */}
                {showSavedTasks && savedTasks.length > 0 && (
                  <div className="p-3 bg-gray-700/50 rounded border border-gray-600">
                    <div className="text-sm text-gray-300 mb-2">Quick select from saved tasks:</div>
                    <div className="max-h-32 overflow-y-auto space-y-1">
                      {Object.entries(groupedSavedTasks).map(([category, tasks]) => (
                        <div key={category}>
                          <div className="text-xs font-semibold text-gray-400 mb-1">{category}</div>
                          <div className="flex flex-wrap gap-1 mb-2">
                            {tasks.map((task) => (
                              <button
                                key={task.id}
                                onClick={() => handleSelectSavedTask(task)}
                                className="px-2 py-1 text-xs bg-blue-600/30 hover:bg-blue-600/50 text-white rounded border border-blue-500/50 transition-colors"
                              >
                                {task.title}
                              </button>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                
                <div className="flex space-x-2">
                  <Input
                    placeholder="Task title..."
                    value={newTaskTitle}
                    onChange={(e) => setNewTaskTitle(e.target.value)}
                    className="bg-gray-700/50 border-gray-600 text-white placeholder-gray-400 flex-1"
                  />
                  {newTaskTitle.trim() && !savedTasks.some(task => task.title === newTaskTitle.trim()) && (
                    <Button
                      onClick={() => {
                        addSavedTask({ title: newTaskTitle.trim() });
                        playSuccess();
                      }}
                      variant="outline"
                      size="sm"
                      className="border-gray-600 text-white hover:bg-gray-700"
                      title="Save this task for future use"
                    >
                      <Star className="h-4 w-4" />
                    </Button>
                  )}
                </div>
                
                <div className="text-sm text-gray-300">
                  {selectedHour !== null ? `Selected: ${selectedHour.toString().padStart(2, '0')}:00` : 'Click on an hour below to select time'}
                </div>
                
                <div className="flex space-x-2">
                  <Button 
                    onClick={handleAddTask}
                    disabled={!newTaskTitle.trim() || selectedHour === null}
                    className="bg-green-600 hover:bg-green-700 text-white disabled:bg-gray-600"
                  >
                    Add Task
                  </Button>
                  <Button 
                    onClick={() => {
                      setShowAddForm(false);
                      setSelectedHour(null);
                      setNewTaskTitle('');
                      setShowSavedTasks(false);
                    }}
                    variant="outline"
                    className="border-gray-600 text-white hover:bg-gray-700"
                  >
                    Cancel
                  </Button>
                </div>
              </div>
            </div>
          )}

          {/* Hour Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-2">
            {Array.from({length: 24}, (_, hour) => {
              const tasks = getTasksForHour(hour);
              const completionStatus = getHourCompletionStatus(hour);
              const isCompleted = isHourCompleted(hour);
              const timeString = `${hour.toString().padStart(2, '0')}:00`;
              
              return (
                <div 
                  key={hour}
                  onClick={() => showAddForm && setSelectedHour(hour)}
                  className={`
                    p-3 rounded-lg border cursor-pointer transition-all duration-200 hover:scale-105
                    ${showAddForm && selectedHour === hour ? 'ring-2 ring-blue-400' : ''}
                    ${isCompleted 
                      ? 'bg-green-600/30 border-green-400/50' 
                      : tasks.length > 0
                      ? 'bg-yellow-600/20 border-yellow-400/50'
                      : 'bg-gray-800/30 border-gray-600/50'
                    }
                    ${showAddForm ? 'hover:border-blue-400/70' : ''}
                  `}
                >
                  <div className="text-center">
                    <div className="text-lg font-bold text-white mb-1">
                      {timeString}
                    </div>
                    {tasks.length > 0 && (
                      <>
                        <div className="text-xs text-gray-300 mb-2">
                          {completionStatus.completed}/{completionStatus.total} done
                        </div>
                        <div className="space-y-1">
                          {tasks.slice(0, 2).map((task) => {
                            const isTaskCompleted = task.completions.some(completion => 
                              new Date(completion).toDateString() === selectedDate.toDateString()
                            );
                            return (
                              <div 
                                key={task.id}
                                className={`text-xs p-1 rounded flex items-center justify-between ${
                                  isTaskCompleted 
                                    ? 'bg-green-600/50 text-white' 
                                    : 'bg-gray-700/50 text-gray-300'
                                }`}
                              >
                                <span className="truncate flex-1 text-left">{task.title}</span>
                                <div className="flex items-center space-x-1 ml-1">
                                  {!isTaskCompleted && (
                                    <button
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        handleComplete(task.id);
                                      }}
                                      className="p-0.5 hover:bg-green-600/30 rounded"
                                    >
                                      <Check className="h-3 w-3" />
                                    </button>
                                  )}
                                  <button
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      removeScheduleItem(task.id);
                                    }}
                                    className="p-0.5 hover:bg-red-600/30 rounded"
                                  >
                                    <Trash2 className="h-3 w-3" />
                                  </button>
                                </div>
                              </div>
                            );
                          })}
                          {tasks.length > 2 && (
                            <div className="text-xs text-gray-400">
                              +{tasks.length - 2} more
                            </div>
                          )}
                        </div>
                      </>
                    )}
                    {tasks.length === 0 && showAddForm && (
                      <div className="text-xs text-gray-400">
                        Click to add task
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Saved Tasks Management - Collapsible */}
      <Card className="bg-black/20 backdrop-blur-sm border-red-500/30">
        <CardHeader>
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <BookOpen className="h-5 w-5 text-red-300" />
              <span className="text-red-300">Saved Tasks</span>
              <div className="text-sm text-gray-400">
                {savedTasks.length} templates
              </div>
            </div>
            <Button
              onClick={() => setShowSavedTaskForm(!showSavedTaskForm)}
              variant="ghost"
              className="text-red-300 hover:bg-red-900/20"
            >
              {showSavedTaskForm ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          {/* Add Saved Task Form - Collapsible */}
          {showSavedTaskForm && (
            <div className="mb-4 p-3 bg-gray-800/50 rounded border border-gray-600">
              <div className="space-y-2">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  <Input
                    placeholder="Task template name..."
                    value={newSavedTaskTitle}
                    onChange={(e) => setNewSavedTaskTitle(e.target.value)}
                    className="bg-gray-700/50 border-gray-600 text-white placeholder-gray-400"
                  />
                  <Input
                    placeholder="Category (optional)..."
                    value={newSavedTaskCategory}
                    onChange={(e) => setNewSavedTaskCategory(e.target.value)}
                    className="bg-gray-700/50 border-gray-600 text-white placeholder-gray-400"
                  />
                </div>
                <Button 
                  onClick={handleAddSavedTask}
                  disabled={!newSavedTaskTitle.trim()}
                  size="sm"
                  className="bg-red-600 hover:bg-red-700 text-white disabled:bg-gray-600"
                >
                  <Plus className="h-4 w-4 mr-1" />
                  Save Template
                </Button>
              </div>
            </div>
          )}

          {/* Saved Tasks List */}
          {savedTasks.length > 0 ? (
            <div className="space-y-3">
              {Object.entries(groupedSavedTasks).map(([category, tasks]) => (
                <div key={category}>
                  <div className="text-sm font-semibold text-gray-300 mb-2 border-b border-gray-600/50 pb-1">
                    {category}
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
                    {tasks.map((task) => (
                      <div 
                        key={task.id}
                        className="flex items-center justify-between p-2 bg-gray-700/30 rounded border border-gray-600/50"
                      >
                        <span className="text-white text-sm flex-1">{task.title}</span>
                        <Button
                          onClick={() => removeSavedTask(task.id)}
                          variant="ghost"
                          size="sm"
                          className="text-red-400 hover:text-red-300 hover:bg-red-900/20 p-1"
                        >
                          <Trash2 className="h-3 w-3" />
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-6">
              <BookOpen className="h-12 w-12 text-gray-400 mx-auto mb-2" />
              <p className="text-gray-400 text-sm">No saved task templates yet</p>
              <p className="text-gray-500 text-xs">Create templates for tasks you use frequently</p>
            </div>
          )}
        </CardContent>
      </Card>

      {dayItems.length === 0 && (
        <Card className="bg-black/10 backdrop-blur-sm border-gray-600">
          <CardContent className="text-center py-12">
            <Clock className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-300 mb-2">No Tasks Scheduled</h3>
            <p className="text-gray-400">Add your first task to start organizing your day!</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
