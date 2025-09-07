import PlayerLevel from "@/components/PlayerLevel";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useGameData } from "@/lib/stores/useGameData";
import { Badge } from "@/components/ui/badge";
import XPBar from "@/components/XPBar";
import { 
  Gamepad2, 
  BookOpen, 
  Target, 
  Calendar, 
  Users, 
  GraduationCap,
  TrendingUp,
  Star
} from "lucide-react";

export default function DashboardPage() {
  const { habits, subjects, goals, books, socialMediaData, timetable, getItemLevel } = useGameData();

  // Calculate stats for each category
  const habitStats = {
    total: habits.length,
    totalXP: habits.reduce((sum, habit) => sum + habit.xp, 0),
    avgLevel: habits.length > 0 ? habits.reduce((sum, habit) => sum + getItemLevel(habit.xp), 0) / habits.length : 0
  };

  const academicStats = {
    total: subjects.length,
    totalXP: subjects.reduce((sum, subject) => sum + subject.xp, 0),
    avgLevel: subjects.length > 0 ? subjects.reduce((sum, subject) => sum + getItemLevel(subject.xp), 0) / subjects.length : 0
  };

  const goalStats = {
    total: goals.length,
    completed: goals.filter(goal => goal.completed).length,
    completionRate: goals.length > 0 ? (goals.filter(goal => goal.completed).length / goals.length) * 100 : 0
  };

  const bookStats = {
    total: books.length,
    completed: books.filter(book => book.completed).length,
    completionRate: books.length > 0 ? (books.filter(book => book.completed).length / books.length) * 100 : 0
  };

  const socialStats = {
    disciplineLevel: getItemLevel(socialMediaData.disciplineXP),
    disciplineXP: socialMediaData.disciplineXP
  };

  const scheduleStats = {
    total: timetable.length,
    totalCompletions: timetable.reduce((sum, item) => sum + item.completions.length, 0)
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-red-400 via-red-300 to-red-500 bg-clip-text text-transparent">
          Life RPG Dashboard
        </h1>
        <p className="text-gray-300 text-lg">Track your progress across all areas of life</p>
        <PlayerLevel />
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Habits Stats */}
        <Card className="bg-gradient-to-br from-red-900/30 to-black/50 border-red-400/50 backdrop-blur-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-white flex items-center space-x-2">
              <Gamepad2 className="h-5 w-5 text-red-400" />
              <span>Habits & Hobbies</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-gray-300">Total Habits:</span>
              <Badge variant="secondary" className="bg-red-600/50 text-white">
                {habitStats.total}
              </Badge>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-300">Total XP:</span>
              <span className="text-white font-bold">{habitStats.totalXP}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-300">Avg Level:</span>
              <span className="text-white font-bold">{habitStats.avgLevel.toFixed(1)}</span>
            </div>
          </CardContent>
        </Card>

        {/* Academic Stats */}
        <Card className="bg-gradient-to-br from-red-900/30 to-black/50 border-red-400/50 backdrop-blur-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-white flex items-center space-x-2">
              <GraduationCap className="h-5 w-5 text-red-400" />
              <span>Academics</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-gray-300">Subjects:</span>
              <Badge variant="secondary" className="bg-red-600/50 text-white">
                {academicStats.total}
              </Badge>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-300">Total XP:</span>
              <span className="text-white font-bold">{academicStats.totalXP}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-300">Avg Level:</span>
              <span className="text-white font-bold">{academicStats.avgLevel.toFixed(1)}</span>
            </div>
          </CardContent>
        </Card>

        {/* Goals Stats */}
        <Card className="bg-gradient-to-br from-red-900/30 to-black/50 border-red-400/50 backdrop-blur-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-white flex items-center space-x-2">
              <Target className="h-5 w-5 text-red-400" />
              <span>Goals</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-gray-300">Completed:</span>
              <Badge variant="secondary" className="bg-red-600/50 text-white">
                {goalStats.completed}/{goalStats.total}
              </Badge>
            </div>
            <div className="space-y-1">
              <div className="flex justify-between items-center">
                <span className="text-gray-300">Success Rate:</span>
                <span className="text-white font-bold">{goalStats.completionRate.toFixed(1)}%</span>
              </div>
              <XPBar 
                current={goalStats.completed}
                max={goalStats.total}
                color="from-red-500 to-red-700"
                size="sm"
                showText={false}
              />
            </div>
          </CardContent>
        </Card>

        {/* Books Stats */}
        <Card className="bg-gradient-to-br from-red-900/30 to-black/50 border-red-400/50 backdrop-blur-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-white flex items-center space-x-2">
              <BookOpen className="h-5 w-5 text-red-400" />
              <span>Books</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-gray-300">Completed:</span>
              <Badge variant="secondary" className="bg-red-600/50 text-white">
                {bookStats.completed}/{bookStats.total}
              </Badge>
            </div>
            <div className="space-y-1">
              <div className="flex justify-between items-center">
                <span className="text-gray-300">Completion Rate:</span>
                <span className="text-white font-bold">{bookStats.completionRate.toFixed(1)}%</span>
              </div>
              <XPBar 
                current={bookStats.completed}
                max={bookStats.total}
                color="from-red-500 to-red-700"
                size="sm"
                showText={false}
              />
            </div>
          </CardContent>
        </Card>

        {/* Social Media Discipline */}
        <Card className="bg-gradient-to-br from-red-900/30 to-black/50 border-red-400/50 backdrop-blur-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-white flex items-center space-x-2">
              <Users className="h-5 w-5 text-red-400" />
              <span>Discipline</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-gray-300">Level:</span>
              <Badge variant="secondary" className="bg-red-600/50 text-white">
                {socialStats.disciplineLevel}
              </Badge>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-300">XP:</span>
              <span className="text-white font-bold">{socialStats.disciplineXP}</span>
            </div>
            <div className="flex items-center space-x-2">
              <Star className="h-4 w-4 text-red-400" />
              <span className="text-gray-300 text-sm">Social Media Control</span>
            </div>
          </CardContent>
        </Card>

        {/* Schedule Stats */}
        <Card className="bg-gradient-to-br from-red-900/30 to-black/50 border-red-400/50 backdrop-blur-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-white flex items-center space-x-2">
              <Calendar className="h-5 w-5 text-red-400" />
              <span>Schedule</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-gray-300">Tasks:</span>
              <Badge variant="secondary" className="bg-red-600/50 text-white">
                {scheduleStats.total}
              </Badge>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-300">Completions:</span>
              <span className="text-white font-bold">{scheduleStats.totalCompletions}</span>
            </div>
            <div className="flex items-center space-x-2">
              <TrendingUp className="h-4 w-4 text-red-400" />
              <span className="text-gray-300 text-sm">Time Management</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions or Recent Activity could go here */}
      <Card className="bg-black/20 backdrop-blur-sm border-gray-500/30">
        <CardHeader>
          <CardTitle className="text-white">Welcome to Your Life RPG!</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-300">
            Use the navigation above to explore different areas of your life. Track habits, manage academics, 
            set goals, read books, monitor social media usage, and organize your schedule. Level up in real life!
          </p>
        </CardContent>
      </Card>
    </div>
  );
}