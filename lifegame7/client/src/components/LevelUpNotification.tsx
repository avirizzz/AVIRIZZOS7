import { useEffect, useState } from "react";
import { useGameData } from "@/lib/stores/useGameData";
import { useAudio } from "@/lib/stores/useAudio";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Crown, Star, Zap } from "lucide-react";

interface LevelUpEvent {
  id: string;
  type: string;
  name: string;
  oldLevel: number;
  newLevel: number;
  timestamp: number;
}

export default function LevelUpNotification() {
  const { levelUpEvents, clearLevelUpEvent } = useGameData();
  const { playSuccess } = useAudio();
  const [displayedEvents, setDisplayedEvents] = useState<LevelUpEvent[]>([]);

  useEffect(() => {
    const newEvents = levelUpEvents.filter(event => 
      !displayedEvents.some(displayed => displayed.id === event.id)
    );
    
    if (newEvents.length > 0) {
      setDisplayedEvents(prev => [...prev, ...newEvents]);
      playSuccess();
      
      // Auto-remove events after 5 seconds
      newEvents.forEach(event => {
        setTimeout(() => {
          clearLevelUpEvent(event.id);
          setDisplayedEvents(prev => prev.filter(e => e.id !== event.id));
        }, 5000);
      });
    }
  }, [levelUpEvents, displayedEvents, clearLevelUpEvent, playSuccess]);

  if (displayedEvents.length === 0) return null;

  return (
    <div className="fixed top-4 right-4 z-50 space-y-2">
      {displayedEvents.map((event) => (
        <Card 
          key={event.id}
          className="bg-gradient-to-r from-yellow-500/90 to-orange-500/90 border-yellow-400 backdrop-blur-sm shadow-lg shadow-yellow-500/50 animate-in slide-in-from-right-full duration-500"
        >
          <div className="p-4">
            <div className="flex items-center space-x-3">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-yellow-300 to-orange-400 flex items-center justify-center animate-pulse">
                  <Crown className="h-6 w-6 text-white" />
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center space-x-2 mb-1">
                  <Zap className="h-4 w-4 text-white" />
                  <span className="text-white font-bold text-sm">LEVEL UP!</span>
                </div>
                <div className="text-white font-semibold">{event.name}</div>
                <div className="flex items-center space-x-2">
                  <Badge variant="secondary" className="bg-white/20 text-white">
                    {event.type}
                  </Badge>
                  <span className="text-white text-sm">
                    Level {event.oldLevel} → {event.newLevel}
                  </span>
                </div>
              </div>
              <div className="flex space-x-1">
                {[...Array(3)].map((_, i) => (
                  <Star 
                    key={i} 
                    className="h-4 w-4 text-white fill-current animate-pulse" 
                    style={{ animationDelay: `${i * 200}ms` }}
                  />
                ))}
              </div>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
}
