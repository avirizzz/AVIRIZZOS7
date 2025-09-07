import { useState } from "react";
import { useAuth } from "@/lib/stores/useAuth";
import { useGameData } from "@/lib/stores/useGameData";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { 
  User, 
  Crown, 
  Trophy, 
  Target, 
  BookOpen, 
  Calendar,
  Users,
  GraduationCap,
  Gamepad2,
  LogOut,
  Edit,
  Save,
  X
} from "lucide-react";

export default function ProfilePage() {
  const { user, logout } = useAuth();
  const { 
    playerLevel, 
    overallXP, 
    habits, 
    subjects, 
    goals, 
    books, 
    timetable,
    getItemLevel 
  } = useGameData();
  
  const [isEditing, setIsEditing] = useState(false);
  const [newUsername, setNewUsername] = useState(user?.username || "");

  const handleSaveUsername = async () => {
    // TODO: Implement username update API call
    setIsEditing(false);
  };

  const handleLogout = () => {
    logout();
    window.location.href = "/";
  };

  const stats = [
    {
      label: "Overall Level",
      value: playerLevel,
      icon: Crown,
      color: "text-yellow-400",
      bgColor: "bg-yellow-400/20"
    },
    {
      label: "Total XP",
      value: overallXP.toLocaleString(),
      icon: Trophy,
      color: "text-red-400",
      bgColor: "bg-red-400/20"
    },
    {
      label: "Active Habits",
      value: habits.length,
      icon: Gamepad2,
      color: "text-green-400",
      bgColor: "bg-green-400/20"
    },
    {
      label: "Subjects",
      value: subjects.length,
      icon: GraduationCap,
      color: "text-blue-400",
      bgColor: "bg-blue-400/20"
    },
    {
      label: "Goals",
      value: goals.filter(g => !g.completed).length,
      icon: Target,
      color: "text-purple-400",
      bgColor: "bg-purple-400/20"
    },
    {
      label: "Books Reading",
      value: books.filter(b => !b.completed).length,
      icon: BookOpen,
      color: "text-orange-400",
      bgColor: "bg-orange-400/20"
    },
    {
      label: "Schedule Items",
      value: timetable.length,
      icon: Calendar,
      color: "text-pink-400",
      bgColor: "bg-pink-400/20"
    }
  ];

  const completedGoals = goals.filter(g => g.completed);
  const completedBooks = books.filter(b => b.completed);

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="text-center space-y-2">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-red-400 via-red-300 to-red-500 bg-clip-text text-transparent">
            AVIRIZZ OS Profile
          </h1>
          <p className="text-gray-400">Manage your account and view your progress</p>
        </div>

        {/* User Info Card */}
        <Card className="bg-black/40 border-red-500/30">
          <CardHeader>
            <CardTitle className="flex items-center gap-3 text-white">
              <User className="h-6 w-6 text-red-400" />
              Account Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <label className="text-sm text-gray-400">Username</label>
                {isEditing ? (
                  <div className="flex items-center gap-2">
                    <Input
                      value={newUsername}
                      onChange={(e) => setNewUsername(e.target.value)}
                      className="bg-black/20 border-red-500/30 text-white max-w-xs"
                    />
                    <Button
                      size="sm"
                      onClick={handleSaveUsername}
                      className="bg-green-600 hover:bg-green-700"
                    >
                      <Save className="h-4 w-4" />
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => {
                        setIsEditing(false);
                        setNewUsername(user?.username || "");
                      }}
                      className="border-red-500/30 text-red-400 hover:bg-red-600/20"
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    <p className="text-white font-medium">{user?.username}</p>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => setIsEditing(true)}
                      className="text-gray-400 hover:text-white"
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                  </div>
                )}
              </div>
              <Button
                onClick={handleLogout}
                variant="outline"
                className="border-red-500/30 text-red-400 hover:bg-red-600/20"
              >
                <LogOut className="h-4 w-4 mr-2" />
                Logout
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <Card key={stat.label} className="bg-black/40 border-red-500/30">
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg ${stat.bgColor}`}>
                      <Icon className={`h-5 w-5 ${stat.color}`} />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-white">{stat.value}</p>
                      <p className="text-sm text-gray-400">{stat.label}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Progress Details */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* Habits Progress */}
          <Card className="bg-black/40 border-red-500/30">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-white">
                <Gamepad2 className="h-5 w-5 text-green-400" />
                Habits Progress
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {habits.length === 0 ? (
                <p className="text-gray-400 text-sm">No habits created yet</p>
              ) : (
                habits.slice(0, 5).map((habit) => {
                  const level = getItemLevel(habit.xp);
                  return (
                    <div key={habit.id} className="flex items-center justify-between">
                      <div>
                        <p className="text-white font-medium">{habit.name}</p>
                        <p className="text-sm text-gray-400">{habit.xp} XP</p>
                      </div>
                      <Badge variant="outline" className="border-green-500/30 text-green-400">
                        Level {level}
                      </Badge>
                    </div>
                  );
                })
              )}
              {habits.length > 5 && (
                <p className="text-sm text-gray-400">+{habits.length - 5} more habits</p>
              )}
            </CardContent>
          </Card>

          {/* Achievements */}
          <Card className="bg-black/40 border-red-500/30">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-white">
                <Trophy className="h-5 w-5 text-yellow-400" />
                Recent Achievements
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {[...completedGoals.slice(-3), ...completedBooks.slice(-3)].length === 0 ? (
                <p className="text-gray-400 text-sm">No achievements yet</p>
              ) : (
                <>
                  {completedGoals.slice(-3).map((goal) => (
                    <div key={goal.id} className="flex items-center gap-2">
                      <Target className="h-4 w-4 text-purple-400" />
                      <span className="text-white text-sm">Completed goal: {goal.title}</span>
                    </div>
                  ))}
                  {completedBooks.slice(-3).map((book) => (
                    <div key={book.id} className="flex items-center gap-2">
                      <BookOpen className="h-4 w-4 text-orange-400" />
                      <span className="text-white text-sm">Finished reading: {book.title}</span>
                    </div>
                  ))}
                </>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Level Progression */}
        <Card className="bg-black/40 border-red-500/30">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-white">
              <Crown className="h-5 w-5 text-yellow-400" />
              Level Progression
            </CardTitle>
            <CardDescription className="text-gray-400">
              Your journey through the AVIRIZZ OS system
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-white font-medium">Current Level: {playerLevel}</span>
                <span className="text-gray-400">{overallXP.toLocaleString()} Total XP</span>
              </div>
              
              <div className="bg-black/20 rounded-full h-4 overflow-hidden">
                <div 
                  className="bg-gradient-to-r from-red-500 to-red-400 h-full transition-all duration-500"
                  style={{ 
                    width: `${Math.min(100, (overallXP % (playerLevel * playerLevel * 100)) / (playerLevel * playerLevel * 100) * 100)}%` 
                  }}
                />
              </div>
              
              <div className="flex justify-between text-sm text-gray-400">
                <span>Level {playerLevel}</span>
                <span>Level {playerLevel + 1}</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}