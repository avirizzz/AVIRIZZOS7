// Game logic and utility functions

export const LEVEL_TITLES = [
  "Noob Idiot", "Rookie Scrub", "Basic Human", "Decent Person", "Solid Individual",
  "Capable Achiever", "Skilled Performer", "Advanced Player", "Elite Performer", 
  "Master of Life", "Legendary Being", "GOATED"
];

export const calculateLevelFromXP = (xp: number): number => {
  return Math.floor(Math.sqrt(xp / 50)) + 1;
};

export const calculateXPForLevel = (level: number): number => {
  return Math.pow(level, 2) * 50;
};

export const getXPForNextLevel = (currentLevel: number): number => {
  return calculateXPForLevel(currentLevel);
};

export const getLevelTitle = (level: number): string => {
  return LEVEL_TITLES[Math.min(level - 1, LEVEL_TITLES.length - 1)] || "GOATED";
};

export const calculateOverallLevel = (
  habitXP: number,
  subjectXP: number,
  goalXP: number,
  bookXP: number,
  disciplineXP: number,
  scheduleXP: number
): number => {
  const totalXP = habitXP + subjectXP + goalXP + bookXP + disciplineXP + scheduleXP;
  return Math.floor(Math.sqrt(totalXP / 100)) + 1;
};

export const getGradeXP = (grade: number): number => {
  return Math.floor(grade * 2); // 2 XP per percentage point
};

export const getGoalXP = (goal: any): number => {
  return goal.completed ? 100 : goal.currentValue * 2;
};

export const getBookXP = (book: any): number => {
  return book.completed ? 200 : book.currentPage * 2;
};

export const getSocialMediaXP = (minutes: number, limit: number): number => {
  return minutes <= limit ? 10 : -15;
};

export const getScheduleXP = (completions: string[]): number => {
  return completions.length * 5;
};

export const isGoalOverdue = (deadline: string): boolean => {
  return new Date() > new Date(deadline);
};

export const getStreakCount = (completions: string[], days: number = 7): number => {
  const recent = completions.filter(completion => {
    const completionDate = new Date(completion);
    const daysDiff = Math.floor((new Date().getTime() - completionDate.getTime()) / (1000 * 60 * 60 * 24));
    return daysDiff < days;
  });
  return Math.min(days, recent.length);
};

export const formatTime = (time: string): string => {
  const [hours, minutes] = time.split(':');
  const hour12 = parseInt(hours) % 12 || 12;
  const ampm = parseInt(hours) >= 12 ? 'PM' : 'AM';
  return `${hour12}:${minutes} ${ampm}`;
};

export const getCompletionPercentage = (current: number, max: number): number => {
  return max > 0 ? Math.min((current / max) * 100, 100) : 0;
};
