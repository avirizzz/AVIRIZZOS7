import { useGameData } from "@/lib/stores/useGameData";
import { Card } from "@/components/ui/card";
import XPBar from "./XPBar";
import { Crown, Star } from "lucide-react";

const LEVEL_TITLES = [
  "Noob Idiot", "Rookie Scrub", "Basic Human", "Decent Person", "Solid Individual",
  "Capable Achiever", "Skilled Performer", "Advanced Player", "Elite Performer", 
  "Master of Life", "Legendary Being", "GOATED"
];

export default function PlayerLevel() {
  const { playerLevel, overallXP, getXPProgressForLevel } = useGameData();
  
  const currentTitle = LEVEL_TITLES[Math.min(playerLevel - 1, LEVEL_TITLES.length - 1)] || "GOATED";
  const nextTitle = LEVEL_TITLES[Math.min(playerLevel, LEVEL_TITLES.length - 1)] || "MAXIMUM LEVEL";
  const { current: currentLevelXP, total: neededXP } = getXPProgressForLevel(overallXP, playerLevel);

  return (
    <Card className="bg-gradient-to-r from-purple-600/20 to-pink-600/20 border-2 border-purple-400/50 backdrop-blur-sm p-6">
      <div className="text-center space-y-4">
        {/* Character Avatar */}
        <div className="flex justify-center">
          <div className="relative">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-yellow-400 via-orange-500 to-red-500 flex items-center justify-center border-4 border-yellow-300 shadow-lg shadow-yellow-500/50 animate-pulse">
              <Crown className="h-12 w-12 text-white" />
            </div>
            <div className="absolute -top-2 -right-2 bg-purple-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold border-2 border-white">
              {playerLevel}
            </div>
          </div>
        </div>

        {/* Level Info */}
        <div className="space-y-2">
          <h2 className="text-2xl font-bold text-white">{currentTitle}</h2>
          <p className="text-purple-300">Level {playerLevel}</p>
          {playerLevel < LEVEL_TITLES.length && (
            <p className="text-sm text-gray-300">
              Next: <span className="text-cyan-400 font-semibold">{nextTitle}</span>
            </p>
          )}
        </div>

        {/* XP Progress */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-gray-300">XP: {overallXP}</span>
            {playerLevel < LEVEL_TITLES.length && (
              <span className="text-gray-300">{currentLevelXP}/{neededXP}</span>
            )}
          </div>
          {playerLevel < LEVEL_TITLES.length && (
            <XPBar 
              current={currentLevelXP} 
              max={neededXP}
              color="from-purple-500 to-pink-500"
              showText={false}
            />
          )}
        </div>

        {/* Stars for visual flair */}
        <div className="flex justify-center space-x-1 opacity-60">
          {[...Array(Math.min(playerLevel, 5))].map((_, i) => (
            <Star key={i} className="h-4 w-4 text-yellow-400 fill-current animate-pulse" style={{animationDelay: `${i * 0.2}s`}} />
          ))}
          {playerLevel > 5 && (
            <span className="text-yellow-400 font-bold text-sm ml-2">★ {playerLevel}</span>
          )}
        </div>
      </div>
    </Card>
  );
}
