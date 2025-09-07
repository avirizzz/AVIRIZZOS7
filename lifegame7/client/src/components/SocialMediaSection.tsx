import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { useGameData } from "@/lib/stores/useGameData";
import { useAudio } from "@/lib/stores/useAudio";
import XPBar from "./XPBar";
import { Users, Shield, Zap, ChevronDown, ChevronUp } from "lucide-react";

export default function SocialMediaSection() {
  const { socialMediaData, setSocialMediaLimit, logSocialMediaTime, getItemLevel } = useGameData();
  const { playSuccess, playHit } = useAudio();
  const [newLimit, setNewLimit] = useState("");
  const [timeSpent, setTimeSpent] = useState("");
  const [showLimitForm, setShowLimitForm] = useState(false);
  const [showLogForm, setShowLogForm] = useState(false);

  const handleSetLimit = () => {
    if (newLimit && !isNaN(Number(newLimit))) {
      setSocialMediaLimit(Number(newLimit));
      setNewLimit("");
      playSuccess();
    }
  };

  const handleLogTime = () => {
    if (timeSpent && !isNaN(Number(timeSpent))) {
      const time = Number(timeSpent);
      logSocialMediaTime(time);
      setTimeSpent("");
      
      if (time <= socialMediaData.dailyLimit) {
        playSuccess();
      } else {
        playHit();
      }
    }
  };

  const disciplineLevel = getItemLevel(socialMediaData.disciplineXP);
  const today = new Date().toDateString();
  const todayUsage = socialMediaData.dailyUsage.find(usage => 
    new Date(usage.date).toDateString() === today
  );
  const todayTime = todayUsage ? todayUsage.minutes : 0;
  const isOverLimit = todayTime > socialMediaData.dailyLimit;
  const remainingTime = Math.max(0, socialMediaData.dailyLimit - todayTime);

  // Calculate progress for discipline level
  const xpForNext = Math.pow(disciplineLevel + 1, 2) * 50;
  const currentLevelXP = socialMediaData.disciplineXP - (disciplineLevel > 1 ? Math.pow(disciplineLevel, 2) * 50 : 0);
  const neededXP = Math.pow(disciplineLevel + 1, 2) * 50 - (disciplineLevel > 1 ? Math.pow(disciplineLevel, 2) * 50 : 0);

  // Calculate week stats
  const weekAgo = new Date();
  weekAgo.setDate(weekAgo.getDate() - 7);
  const weekUsage = socialMediaData.dailyUsage.filter(usage => 
    new Date(usage.date) >= weekAgo
  );
  const weekTotal = weekUsage.reduce((sum, usage) => sum + usage.minutes, 0);
  const weekAverage = weekUsage.length > 0 ? weekTotal / weekUsage.length : 0;

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-3 mb-6">
        <Users className="h-6 w-6 text-red-400" />
        <h2 className="text-2xl font-bold text-white">Social Media Discipline Meter</h2>
      </div>

      {/* Discipline Level Display */}
      <Card className="bg-gradient-to-r from-red-600/20 to-purple-600/20 border-red-500/30 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="text-white flex items-center space-x-3">
            <Shield className="h-6 w-6 text-purple-400" />
            <span>Discipline Level {disciplineLevel}</span>
            <Badge variant="secondary" className="bg-purple-600/50 text-white">
              {socialMediaData.disciplineXP} XP
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <XPBar 
            current={currentLevelXP}
            max={neededXP}
            color="from-purple-500 to-pink-500"
            size="lg"
          />
          <div className="text-center text-gray-300">
            {currentLevelXP}/{neededXP} XP to level {disciplineLevel + 1}
          </div>
        </CardContent>
      </Card>

      {/* Daily Limit Setting - Collapsible */}
      <Card className="bg-black/20 backdrop-blur-sm border-red-500/30">
        <CardHeader>
          <div className="flex justify-between items-center">
            <CardTitle className="text-red-300">Set Daily Limit</CardTitle>
            <Button
              onClick={() => setShowLimitForm(!showLimitForm)}
              variant="ghost"
              className="text-red-300 hover:bg-red-900/20"
            >
              {showLimitForm ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
            </Button>
          </div>
        </CardHeader>
        {showLimitForm && (
          <CardContent className="space-y-4">
            <div className="flex space-x-2">
              <Input
                placeholder="Daily limit (minutes)..."
                value={newLimit}
                onChange={(e) => setNewLimit(e.target.value)}
                type="number"
                min="0"
                className="bg-gray-800/50 border-gray-600 text-white placeholder-gray-400"
              />
              <Button 
                onClick={handleSetLimit}
                className="bg-red-600 hover:bg-red-700 text-white"
              >
                Set Limit
              </Button>
            </div>
            <div className="text-sm text-gray-400">
              Current limit: {socialMediaData.dailyLimit} minutes per day
            </div>
          </CardContent>
        )}
      </Card>

      {/* Log Time - Collapsible */}
      <Card className="bg-black/20 backdrop-blur-sm border-red-500/30">
        <CardHeader>
          <div className="flex justify-between items-center">
            <CardTitle className="text-red-300">Log Today's Usage</CardTitle>
            <Button
              onClick={() => setShowLogForm(!showLogForm)}
              variant="ghost"
              className="text-red-300 hover:bg-red-900/20"
            >
              {showLogForm ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
            </Button>
          </div>
        </CardHeader>
        {showLogForm && (
          <CardContent className="space-y-4">
            <div className="flex space-x-2">
              <Input
                placeholder="Time spent (minutes)..."
                value={timeSpent}
                onChange={(e) => setTimeSpent(e.target.value)}
                type="number"
                min="0"
                className="bg-gray-800/50 border-gray-600 text-white placeholder-gray-400"
              />
              <Button 
                onClick={handleLogTime}
                className="bg-red-600 hover:bg-red-700 text-white"
              >
                Log Time
              </Button>
            </div>
          </CardContent>
        )}
      </Card>

      {/* Today's Status */}
      <Card className={`backdrop-blur-sm ${
        isOverLimit 
          ? "bg-gradient-to-br from-red-600/30 to-pink-600/30 border-red-400/50"
          : "bg-gradient-to-br from-green-600/30 to-emerald-600/30 border-green-400/50"
      }`}>
        <CardHeader>
          <CardTitle className="text-white flex items-center space-x-3">
            <Zap className={`h-6 w-6 ${isOverLimit ? 'text-red-400' : 'text-green-400'}`} />
            <span>Today's Status</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4 text-center">
            <div>
              <div className="text-2xl font-bold text-white">{todayTime}</div>
              <div className="text-sm text-gray-300">Minutes Used</div>
            </div>
            <div>
              <div className={`text-2xl font-bold ${isOverLimit ? 'text-red-400' : 'text-green-400'}`}>
                {isOverLimit ? `+${todayTime - socialMediaData.dailyLimit}` : remainingTime}
              </div>
              <div className="text-sm text-gray-300">
                {isOverLimit ? 'Over Limit' : 'Remaining'}
              </div>
            </div>
          </div>
          
          <XPBar 
            current={todayTime}
            max={socialMediaData.dailyLimit}
            color={isOverLimit ? "from-red-500 to-pink-500" : "from-green-500 to-emerald-500"}
            size="md"
            showText={false}
          />

          <div className="flex justify-center">
            <Badge variant="secondary" className={
              isOverLimit 
                ? "bg-red-600/50 text-white"
                : "bg-green-600/50 text-white"
            }>
              {isOverLimit ? "DISCIPLINE CHALLENGED!" : "STAYING DISCIPLINED!"}
            </Badge>
          </div>
        </CardContent>
      </Card>

      {/* Week Stats */}
      {weekUsage.length > 0 && (
        <Card className="bg-black/20 backdrop-blur-sm border-gray-500/30">
          <CardHeader>
            <CardTitle className="text-gray-300">This Week's Stats</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="grid grid-cols-2 gap-4 text-center">
              <div>
                <div className="text-xl font-bold text-white">{weekTotal}</div>
                <div className="text-sm text-gray-400">Total Minutes</div>
              </div>
              <div>
                <div className="text-xl font-bold text-white">{weekAverage.toFixed(1)}</div>
                <div className="text-sm text-gray-400">Daily Average</div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
