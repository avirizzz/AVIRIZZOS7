import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import PlayerLevel from "./PlayerLevel";
import HabitsSection from "./HabitsSection";
import AcademicsSection from "./AcademicsSection";
import GoalsSection from "./GoalsSection";
import BooksSection from "./BooksSection";
import SocialMediaSection from "./SocialMediaSection";
import TimetableSection from "./TimetableSection";
import { useGameData } from "@/lib/stores/useGameData";
import { Gamepad2, BookOpen, Target, Calendar, Users, GraduationCap, Zap } from "lucide-react";

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState("habits");
  const { playerLevel } = useGameData();

  return (
    <div className="w-full h-full p-4 overflow-auto scrollbar-thin scrollbar-track-transparent scrollbar-thumb-purple-500">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="text-center space-y-4">
          <div className="flex items-center justify-center space-x-3">
            <Zap className="h-8 w-8 text-yellow-400 animate-pulse" />
            <h1 className="text-4xl font-bold bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              AVIRIZZ OS DASHBOARD
            </h1>
            <Zap className="h-8 w-8 text-yellow-400 animate-pulse" />
          </div>
          <p className="text-gray-400 text-lg">Your Personal Growth Operating System</p>
          <PlayerLevel />
        </div>

        {/* Quest Board Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-6 bg-black/20 backdrop-blur-sm border border-purple-500/30 rounded-xl p-1">
            <TabsTrigger 
              value="habits" 
              className="flex items-center space-x-2 data-[state=active]:bg-purple-600/50 data-[state=active]:text-white"
            >
              <Gamepad2 className="h-4 w-4" />
              <span className="hidden sm:inline">Habits</span>
            </TabsTrigger>
            <TabsTrigger 
              value="academics"
              className="flex items-center space-x-2 data-[state=active]:bg-blue-600/50 data-[state=active]:text-white"
            >
              <GraduationCap className="h-4 w-4" />
              <span className="hidden sm:inline">Academics</span>
            </TabsTrigger>
            <TabsTrigger 
              value="goals"
              className="flex items-center space-x-2 data-[state=active]:bg-green-600/50 data-[state=active]:text-white"
            >
              <Target className="h-4 w-4" />
              <span className="hidden sm:inline">Goals</span>
            </TabsTrigger>
            <TabsTrigger 
              value="books"
              className="flex items-center space-x-2 data-[state=active]:bg-orange-600/50 data-[state=active]:text-white"
            >
              <BookOpen className="h-4 w-4" />
              <span className="hidden sm:inline">Books</span>
            </TabsTrigger>
            <TabsTrigger 
              value="social"
              className="flex items-center space-x-2 data-[state=active]:bg-red-600/50 data-[state=active]:text-white"
            >
              <Users className="h-4 w-4" />
              <span className="hidden sm:inline">Social</span>
            </TabsTrigger>
            <TabsTrigger 
              value="timetable"
              className="flex items-center space-x-2 data-[state=active]:bg-yellow-600/50 data-[state=active]:text-white"
            >
              <Calendar className="h-4 w-4" />
              <span className="hidden sm:inline">Schedule</span>
            </TabsTrigger>
          </TabsList>

          <div className="mt-6">
            <TabsContent value="habits" className="mt-0">
              <HabitsSection />
            </TabsContent>
            <TabsContent value="academics" className="mt-0">
              <AcademicsSection />
            </TabsContent>
            <TabsContent value="goals" className="mt-0">
              <GoalsSection />
            </TabsContent>
            <TabsContent value="books" className="mt-0">
              <BooksSection />
            </TabsContent>
            <TabsContent value="social" className="mt-0">
              <SocialMediaSection />
            </TabsContent>
            <TabsContent value="timetable" className="mt-0">
              <TimetableSection />
            </TabsContent>
          </div>
        </Tabs>
      </div>
    </div>
  );
}
