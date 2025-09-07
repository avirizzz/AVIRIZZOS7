import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { useGameData } from "@/lib/stores/useGameData";
import { useAudio } from "@/lib/stores/useAudio";
import XPBar from "./XPBar";
import { Plus, Trash2, Check, X, Gamepad2, Calendar, Flame, ChevronDown, ChevronUp } from "lucide-react";

export default function HabitsSection() {
  const { habits, addHabit, removeHabit, markHabitComplete, unmarkHabitComplete, getItemLevel, getXPProgressForLevel } = useGameData();
  const { playSuccess, playHit } = useAudio();
  const [newHabitName, setNewHabitName] = useState("");
  const [showAddForm, setShowAddForm] = useState(false);

  const handleAddHabit = () => {
    if (newHabitName.trim()) {
      addHabit(newHabitName.trim());
      setNewHabitName("");
      playSuccess();
    }
  };

  const handleMarkComplete = (habitId: string) => {
    markHabitComplete(habitId);
    playSuccess();
  };

  const handleUnmarkComplete = (habitId: string) => {
    unmarkHabitComplete(habitId);
    playHit();
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-3 mb-6">
        <Gamepad2 className="h-6 w-6 text-red-400" />
        <h2 className="text-2xl font-bold text-white">Habits & Hobbies Quest Board</h2>
      </div>

      {/* Add New Habit - Collapsible */}
      <Card className="bg-black/20 backdrop-blur-sm border-red-500/30">
        <CardHeader>
          <div className="flex justify-between items-center">
            <CardTitle className="text-red-300">Add New Habit/Hobby</CardTitle>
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
            <div className="flex space-x-2">
              <Input
                placeholder="Enter habit/hobby name..."
                value={newHabitName}
                onChange={(e) => setNewHabitName(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleAddHabit()}
                className="bg-gray-800/50 border-gray-600 text-white placeholder-gray-400"
              />
              <Button 
                onClick={handleAddHabit}
                className="bg-red-600 hover:bg-red-700 text-white"
              >
                <Plus className="h-4 w-4" />
              </Button>
            </div>
          </CardContent>
        )}
      </Card>

      {/* Habits Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {habits.map((habit) => {
          const level = getItemLevel(habit.xp);
          const { current: currentLevelXP, total: neededXP } = getXPProgressForLevel(habit.xp, level);

          // Check if completed today
          const today = new Date().toDateString();
          const isCompletedToday = habit.dailyCompletions?.some(completion => 
            new Date(completion).toDateString() === today
          ) || false;

          // Calculate streak (consecutive days in the last week)
          const recentCompletions = habit.dailyCompletions?.filter(completion => {
            const completionDate = new Date(completion);
            const daysDiff = Math.floor((new Date().getTime() - completionDate.getTime()) / (1000 * 60 * 60 * 24));
            return daysDiff < 7;
          }).length || 0;

          return (
            <Card 
              key={habit.id} 
              className={`backdrop-blur-sm hover:scale-105 transition-transform duration-200 ${
                isCompletedToday 
                  ? "bg-gradient-to-br from-green-600/30 to-emerald-600/30 border-green-400/50"
                  : "bg-gradient-to-br from-red-600/20 to-red-800/20 border-red-400/50"
              }`}
            >
              <CardHeader className="pb-2">
                <div className="flex justify-between items-start">
                  <CardTitle className="text-white text-lg">{habit.name}</CardTitle>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => removeHabit(habit.id)}
                    className="text-red-400 hover:text-red-300 hover:bg-red-900/20"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
                <div className="flex items-center space-x-2 flex-wrap">
                  <Badge variant="secondary" className="bg-red-600/50 text-white">
                    Level {level}
                  </Badge>
                  <span className="text-sm text-gray-300">{habit.xp} XP</span>
                  {isCompletedToday && (
                    <Badge className="bg-green-600/50 text-white">
                      <Check className="h-3 w-3 mr-1" />
                      Done Today
                    </Badge>
                  )}
                  {recentCompletions > 0 && (
                    <Badge className="bg-orange-600/50 text-white">
                      <Flame className="h-3 w-3 mr-1" />
                      {recentCompletions}
                    </Badge>
                  )}
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <XPBar 
                  current={currentLevelXP}
                  max={neededXP}
                  color={isCompletedToday ? "from-green-500 to-emerald-500" : "from-purple-500 to-pink-500"}
                  size="sm"
                  showText={false}
                />
                
                {/* Today's Status and Actions */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center space-x-1">
                      <Calendar className="h-4 w-4 text-gray-400" />
                      <span className="text-gray-300">Today:</span>
                    </div>
                    <span className={`font-medium ${isCompletedToday ? 'text-green-400' : 'text-gray-400'}`}>
                      {isCompletedToday ? 'Completed' : 'Pending'}
                    </span>
                  </div>
                  
                  <div className="flex space-x-2">
                    {!isCompletedToday ? (
                      <Button
                        onClick={() => handleMarkComplete(habit.id)}
                        className="flex-1 bg-green-600 hover:bg-green-700 text-white"
                        size="sm"
                      >
                        <Check className="h-4 w-4 mr-1" />
                        Mark Complete
                      </Button>
                    ) : (
                      <Button
                        onClick={() => handleUnmarkComplete(habit.id)}
                        variant="outline"
                        size="sm"
                        className="flex-1 border-green-400/50 text-green-400 hover:bg-green-600/20"
                      >
                        <X className="h-4 w-4 mr-1" />
                        Undo
                      </Button>
                    )}
                  </div>
                </div>

                <div className="text-xs text-center text-gray-400">
                  {currentLevelXP}/{neededXP} XP to level {level + 1}
                </div>

                {/* Completion Stats */}
                <div className="text-xs text-gray-400 text-center border-t border-gray-600/50 pt-2">
                  Total completions: {habit.dailyCompletions?.length || 0}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {habits.length === 0 && (
        <Card className="bg-black/10 backdrop-blur-sm border-gray-600">
          <CardContent className="text-center py-12">
            <Gamepad2 className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-300 mb-2">No Habits Yet</h3>
            <p className="text-gray-400">Add your first habit or hobby to start leveling up!</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
