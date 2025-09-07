import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { useGameData } from "@/lib/stores/useGameData";
import { useAudio } from "@/lib/stores/useAudio";
import XPBar from "./XPBar";
import { Plus, Trash2, Check, Target, Calendar, Clock, AlertTriangle, ChevronDown, ChevronUp } from "lucide-react";

export default function GoalsSection() {
  const { goals, addGoal, removeGoal, updateGoalProgress, completeGoal } = useGameData();
  const { playSuccess } = useAudio();
  const [newGoalTitle, setNewGoalTitle] = useState("");
  const [newGoalDescription, setNewGoalDescription] = useState("");
  const [newGoalType, setNewGoalType] = useState<"weekly" | "monthly">("weekly");
  const [newGoalTarget, setNewGoalTarget] = useState("");
  const [customDeadline, setCustomDeadline] = useState("");
  const [useCustomDeadline, setUseCustomDeadline] = useState(false);
  const [showAddForm, setShowAddForm] = useState(false);

  const handleAddGoal = () => {
    if (newGoalTitle.trim() && newGoalTarget) {
      const deadlineToUse = useCustomDeadline && customDeadline ? customDeadline : undefined;
      addGoal({
        title: newGoalTitle.trim(),
        description: newGoalDescription.trim(),
        type: newGoalType,
        targetValue: Number(newGoalTarget)
      }, deadlineToUse);
      setNewGoalTitle("");
      setNewGoalDescription("");
      setNewGoalTarget("");
      setCustomDeadline("");
      setUseCustomDeadline(false);
      playSuccess();
    }
  };

  const getTimeRemaining = (deadline: string) => {
    const now = new Date();
    const end = new Date(deadline);
    const timeDiff = end.getTime() - now.getTime();
    
    if (timeDiff <= 0) return "Overdue";
    
    const days = Math.floor(timeDiff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((timeDiff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    
    if (days > 0) {
      return `${days} day${days > 1 ? 's' : ''} left`;
    } else if (hours > 0) {
      return `${hours} hour${hours > 1 ? 's' : ''} left`;
    } else {
      return "Less than 1 hour left";
    }
  };

  const getDaysUntilDeadline = (deadline: string) => {
    const now = new Date();
    const end = new Date(deadline);
    return Math.ceil((end.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
  };

  const handleProgressUpdate = (goalId: string, increment: number) => {
    updateGoalProgress(goalId, increment);
    playSuccess();
  };

  const handleComplete = (goalId: string) => {
    completeGoal(goalId);
    playSuccess();
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-3 mb-6">
        <Target className="h-6 w-6 text-red-400" />
        <h2 className="text-2xl font-bold text-white">Goals & Achievements</h2>
      </div>

      {/* Add New Goal - Collapsible */}
      <Card className="bg-black/20 backdrop-blur-sm border-red-500/30">
        <CardHeader>
          <div className="flex justify-between items-center">
            <CardTitle className="text-red-300">Create New Goal</CardTitle>
            <Button
              onClick={() => setShowAddForm(!showAddForm)}
              variant="ghost"
              className="text-red-300 hover:bg-red-900/20"
            >
              {showAddForm ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
            </Button>
          </div>
        </CardHeader>
        {showAddForm && (
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                placeholder="Goal title..."
                value={newGoalTitle}
                onChange={(e) => setNewGoalTitle(e.target.value)}
                className="bg-gray-800/50 border-gray-600 text-white placeholder-gray-400"
              />
              <Input
                placeholder="Target value..."
                value={newGoalTarget}
                onChange={(e) => setNewGoalTarget(e.target.value)}
                type="number"
                min="1"
                className="bg-gray-800/50 border-gray-600 text-white placeholder-gray-400"
              />
            </div>
            <Textarea
              placeholder="Goal description (optional)..."
              value={newGoalDescription}
              onChange={(e) => setNewGoalDescription(e.target.value)}
              className="bg-gray-800/50 border-gray-600 text-white placeholder-gray-400"
              rows={2}
            />
            <div className="space-y-3">
              <div className="flex space-x-2">
                <select
                  value={newGoalType}
                  onChange={(e) => setNewGoalType(e.target.value as "weekly" | "monthly")}
                  className="bg-gray-800/50 border border-gray-600 rounded-md px-3 py-2 text-white"
                >
                  <option value="weekly">Weekly Goal</option>
                  <option value="monthly">Monthly Goal</option>
                </select>
                <label className="flex items-center space-x-2 text-white">
                  <input
                    type="checkbox"
                    checked={useCustomDeadline}
                    onChange={(e) => setUseCustomDeadline(e.target.checked)}
                    className="rounded"
                  />
                  <span className="text-sm">Custom deadline</span>
                </label>
              </div>
              {useCustomDeadline && (
                <Input
                  type="datetime-local"
                  value={customDeadline}
                  onChange={(e) => setCustomDeadline(e.target.value)}
                  className="bg-gray-800/50 border-gray-600 text-white"
                  min={new Date().toISOString().slice(0, 16)}
                />
              )}
              <Button 
                onClick={handleAddGoal}
                disabled={!newGoalTitle.trim() || !newGoalTarget || (useCustomDeadline && !customDeadline)}
                className="bg-red-600 hover:bg-red-700 text-white disabled:bg-gray-600 w-full"
              >
                <Plus className="h-4 w-4 mr-1" />
                Create Goal
              </Button>
            </div>
          </CardContent>
        )}
      </Card>

      {/* Goals Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {goals.map((goal) => {
          const progressPercentage = (goal.currentValue / goal.targetValue) * 100;
          const isCompleted = goal.completed;
          const isOverdue = new Date() > new Date(goal.deadline) && !isCompleted;
          const daysUntilDeadline = getDaysUntilDeadline(goal.deadline);
          const isUrgent = daysUntilDeadline <= 2 && daysUntilDeadline > 0 && !isCompleted;

          return (
            <Card 
              key={goal.id} 
              className={`backdrop-blur-sm hover:scale-105 transition-transform duration-200 ${
                isCompleted 
                  ? "bg-gradient-to-br from-green-600/30 to-emerald-600/30 border-green-400/50"
                  : isOverdue
                  ? "bg-gradient-to-br from-red-600/20 to-pink-600/20 border-red-400/50"
                  : "bg-gradient-to-br from-green-600/20 to-teal-600/20 border-green-400/50"
              }`}
            >
              <CardHeader className="pb-2">
                <div className="flex justify-between items-start">
                  <CardTitle className="text-white text-lg">{goal.title}</CardTitle>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => removeGoal(goal.id)}
                    className="text-red-400 hover:text-red-300 hover:bg-red-900/20"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
                <div className="flex items-center space-x-2 flex-wrap">
                  <Badge variant="secondary" className={
                    goal.type === "weekly" 
                      ? "bg-blue-600/50 text-white" 
                      : "bg-purple-600/50 text-white"
                  }>
                    <Calendar className="h-3 w-3 mr-1" />
                    {goal.type}
                  </Badge>
                  {isCompleted && (
                    <Badge className="bg-green-600/50 text-white">
                      <Check className="h-3 w-3 mr-1" />
                      Completed
                    </Badge>
                  )}
                  {isOverdue && (
                    <Badge variant="destructive">
                      <AlertTriangle className="h-3 w-3 mr-1" />
                      Overdue
                    </Badge>
                  )}
                  {isUrgent && (
                    <Badge className="bg-yellow-600/50 text-white">
                      <Clock className="h-3 w-3 mr-1" />
                      Urgent
                    </Badge>
                  )}
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {goal.description && (
                  <p className="text-sm text-gray-300">{goal.description}</p>
                )}
                <div className="text-center">
                  <div className="text-2xl font-bold text-white">
                    {goal.currentValue}/{goal.targetValue}
                  </div>
                  <div className="text-sm text-gray-400">
                    Progress: {progressPercentage.toFixed(1)}%
                  </div>
                </div>
                <XPBar 
                  current={goal.currentValue}
                  max={goal.targetValue}
                  color="from-green-500 to-teal-500"
                  size="sm"
                  showText={false}
                />
                <div className="text-xs text-center space-y-1">
                  <div className={`font-medium ${
                    isOverdue ? 'text-red-400' :
                    isUrgent ? 'text-yellow-400' :
                    'text-gray-400'
                  }`}>
                    <Clock className="h-3 w-3 inline mr-1" />
                    {getTimeRemaining(goal.deadline)}
                  </div>
                  <div className="text-gray-500">
                    Due: {new Date(goal.deadline).toLocaleDateString()}
                  </div>
                </div>
                {!isCompleted && (
                  <div className="flex space-x-2">
                    <Button
                      onClick={() => handleProgressUpdate(goal.id, 1)}
                      className="flex-1 bg-blue-600 hover:bg-blue-700 text-white"
                      size="sm"
                    >
                      +1
                    </Button>
                    <Button
                      onClick={() => handleProgressUpdate(goal.id, 5)}
                      className="flex-1 bg-green-600 hover:bg-green-700 text-white"
                      size="sm"
                    >
                      +5
                    </Button>
                    {goal.currentValue >= goal.targetValue && (
                      <Button
                        onClick={() => handleComplete(goal.id)}
                        className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white"
                        size="sm"
                      >
                        <Check className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>

      {goals.length === 0 && (
        <Card className="bg-black/10 backdrop-blur-sm border-gray-600">
          <CardContent className="text-center py-12">
            <Target className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-300 mb-2">No Goals Set</h3>
            <p className="text-gray-400">Create your first goal to start achieving greatness!</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
