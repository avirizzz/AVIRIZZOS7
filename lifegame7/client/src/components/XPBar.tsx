import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

interface XPBarProps {
  current: number;
  max: number;
  color?: string;
  showText?: boolean;
  size?: "sm" | "md" | "lg";
}

export default function XPBar({ 
  current, 
  max, 
  color = "from-blue-500 to-purple-500",
  showText = true,
  size = "md" 
}: XPBarProps) {
  const percentage = max > 0 ? Math.min((current / max) * 100, 100) : 0;
  
  const heightClass = {
    sm: "h-2",
    md: "h-4",
    lg: "h-6"
  }[size];

  return (
    <div className="w-full space-y-1">
      <div className={cn("relative w-full rounded-full overflow-hidden bg-gray-800/50 border border-gray-600", heightClass)}>
        <div 
          className={cn(
            "h-full bg-gradient-to-r transition-all duration-500 ease-out shadow-sm",
            color,
            percentage > 0 && "shadow-[0_0_10px_rgba(168,85,247,0.4)]"
          )}
          style={{ width: `${percentage}%` }}
        />
        {size === "lg" && (
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-pulse" />
        )}
      </div>
      {showText && (
        <div className="flex justify-between text-xs text-gray-300">
          <span>{current} XP</span>
          <span>{max} XP</span>
        </div>
      )}
    </div>
  );
}
