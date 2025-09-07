import { create } from "zustand";
import { subscribeWithSelector } from "zustand/middleware";
import { getLocalStorage, setLocalStorage } from "@/lib/utils";

// Types
export interface Habit {
  id: string;
  name: string;
  xp: number;
  dailyCompletions: string[]; // Array of date strings when habit was completed
  createdAt: string;
}

export interface Grade {
  scored: number;
  total: number;
  date: string;
}

export interface Subject {
  id: string;
  name: string;
  xp: number;
  grades: Grade[];
  createdAt: string;
}

export interface Goal {
  id: string;
  title: string;
  description: string;
  type: "weekly" | "monthly";
  targetValue: number;
  currentValue: number;
  completed: boolean;
  createdAt: string;
  deadline: string;
}

export interface Book {
  id: string;
  title: string;
  author: string;
  totalPages: number;
  currentPage: number;
  completed: boolean;
  completedAt?: string;
  createdAt: string;
}

export interface SocialMediaUsage {
  date: string;
  minutes: number;
}

export interface SocialMediaData {
  dailyLimit: number;
  dailyUsage: SocialMediaUsage[];
  disciplineXP: number;
}

export interface ScheduleItem {
  id: string;
  title: string;
  time: string;
  type: "daily" | "weekly" | "date-specific";
  day?: string;
  completions: string[];
  createdAt: string;
}

export interface SavedTask {
  id: string;
  title: string;
  category?: string;
  createdAt: string;
}

export interface LevelUpEvent {
  id: string;
  type: string;
  name: string;
  oldLevel: number;
  newLevel: number;
  timestamp: number;
}

interface GameDataState {
  // Data
  habits: Habit[];
  subjects: Subject[];
  goals: Goal[];
  books: Book[];
  socialMediaData: SocialMediaData;
  timetable: ScheduleItem[];
  
  // Calculated fields
  playerLevel: number;
  overallXP: number;
  levelUpEvents: LevelUpEvent[];
  
  // Actions
  initializeData: () => void;
  calculateOverallLevel: () => void;
  getItemLevel: (xp: number) => number;
  getXPForNextLevel: (level: number) => number;
  getXPProgressForLevel: (xp: number, level: number) => { current: number; total: number };
  clearLevelUpEvent: (eventId: string) => void;
  
  // Habit actions
  addHabit: (name: string) => void;
  removeHabit: (id: string) => void;
  updateHabitXP: (id: string, xpChange: number) => void;
  markHabitComplete: (id: string) => void;
  unmarkHabitComplete: (id: string) => void;
  
  // Subject actions
  addSubject: (name: string) => void;
  removeSubject: (id: string) => void;
  addGrade: (subjectId: string, scored: number, total: number) => void;
  
  // Goal actions
  addGoal: (goal: Omit<Goal, 'id' | 'currentValue' | 'completed' | 'createdAt' | 'deadline'>, customDeadline?: string) => void;
  removeGoal: (id: string) => void;
  updateGoalProgress: (id: string, increment: number) => void;
  completeGoal: (id: string) => void;
  
  // Book actions
  addBook: (book: Omit<Book, 'id' | 'currentPage' | 'completed' | 'createdAt'>) => void;
  removeBook: (id: string) => void;
  updateBookProgress: (id: string, pages: number) => void;
  completeBook: (id: string) => void;
  
  // Social media actions
  setSocialMediaLimit: (limit: number) => void;
  logSocialMediaTime: (minutes: number) => void;
  
  // Timetable actions
  addScheduleItem: (item: Omit<ScheduleItem, 'id' | 'completions' | 'createdAt'>) => void;
  removeScheduleItem: (id: string) => void;
  completeScheduleItem: (id: string) => void;
  
  // Saved tasks management
  savedTasks: SavedTask[];
  addSavedTask: (task: Omit<SavedTask, 'id' | 'createdAt'>) => void;
  removeSavedTask: (id: string) => void;
  updateSavedTask: (id: string, updates: Partial<Omit<SavedTask, 'id' | 'createdAt'>>) => void;
}

const STORAGE_KEY = "life-rpg-data";

const generateId = () => Math.random().toString(36).substr(2, 9);

export const useGameData = create<GameDataState>()(
  subscribeWithSelector((set, get) => ({
    // Initial state
    habits: [],
    subjects: [],
    goals: [],
    books: [],
    socialMediaData: {
      dailyLimit: 120, // 2 hours default
      dailyUsage: [],
      disciplineXP: 0
    },
    timetable: [],
    savedTasks: [],
    playerLevel: 1,
    overallXP: 0,
    levelUpEvents: [],
    
    initializeData: () => {
      const stored = getLocalStorage(STORAGE_KEY);
      if (stored) {
        set(stored);
      }
      get().calculateOverallLevel();
    },
    
    calculateOverallLevel: () => {
      const state = get();
      const habitXP = state.habits.reduce((sum, habit) => sum + habit.xp, 0);
      const subjectXP = state.subjects.reduce((sum, subject) => sum + subject.xp, 0);
      const goalXP = state.goals.reduce((sum, goal) => sum + (goal.completed ? 100 : goal.currentValue * 2), 0);
      const bookXP = state.books.reduce((sum, book) => sum + (book.completed ? 200 : book.currentPage * 2), 0);
      const disciplineXP = state.socialMediaData.disciplineXP;
      const scheduleXP = state.timetable.reduce((sum, item) => sum + (item.completions.length * 5), 0);
      
      const totalXP = habitXP + subjectXP + goalXP + bookXP + disciplineXP + scheduleXP;
      const newLevel = Math.floor(Math.sqrt(totalXP / 100)) + 1;
      
      const oldLevel = state.playerLevel;
      if (newLevel > oldLevel) {
        // Level up event
        const event: LevelUpEvent = {
          id: generateId(),
          type: "Overall",
          name: "Player Level",
          oldLevel,
          newLevel,
          timestamp: Date.now()
        };
        set(state => ({
          levelUpEvents: [...state.levelUpEvents, event]
        }));
      }
      
      set({ playerLevel: newLevel, overallXP: totalXP });
      
      // Save to localStorage
      setTimeout(() => {
        setLocalStorage(STORAGE_KEY, {
          ...get(),
          levelUpEvents: [] // Don't persist events
        });
      }, 100);
    },
    
    getItemLevel: (xp: number) => {
      return Math.floor(Math.sqrt(xp / 50)) + 1;
    },
    
    getXPForNextLevel: (level: number) => {
      return Math.pow(level, 2) * 50;
    },
    
    getXPProgressForLevel: (xp: number, level: number) => {
      const currentLevelXP = Math.pow(level - 1, 2) * 50;
      const nextLevelXP = Math.pow(level, 2) * 50;
      return {
        current: Math.max(0, xp - currentLevelXP),
        total: nextLevelXP - currentLevelXP
      };
    },
    
    clearLevelUpEvent: (eventId: string) => {
      set(state => ({
        levelUpEvents: state.levelUpEvents.filter(event => event.id !== eventId)
      }));
    },
    
    // Habit actions
    addHabit: (name: string) => {
      const habit: Habit = {
        id: generateId(),
        name,
        xp: 0,
        dailyCompletions: [],
        createdAt: new Date().toISOString()
      };
      set(state => ({ habits: [...state.habits, habit] }));
      get().calculateOverallLevel();
    },
    
    removeHabit: (id: string) => {
      set(state => ({ habits: state.habits.filter(h => h.id !== id) }));
      get().calculateOverallLevel();
    },
    
    updateHabitXP: (id: string, xpChange: number) => {
      set(state => ({
        habits: state.habits.map(habit => {
          if (habit.id === id) {
            const oldLevel = get().getItemLevel(habit.xp);
            const newXP = Math.max(0, habit.xp + xpChange);
            const newLevel = get().getItemLevel(newXP);
            
            if (newLevel > oldLevel) {
              const event: LevelUpEvent = {
                id: generateId(),
                type: "Habit",
                name: habit.name,
                oldLevel,
                newLevel,
                timestamp: Date.now()
              };
              setTimeout(() => {
                set(state => ({
                  levelUpEvents: [...state.levelUpEvents, event]
                }));
              }, 100);
            }
            
            return { ...habit, xp: newXP };
          }
          return habit;
        })
      }));
      get().calculateOverallLevel();
    },
    
    markHabitComplete: (id: string) => {
      const today = new Date().toDateString();
      set(state => ({
        habits: state.habits.map(habit => {
          if (habit.id === id) {
            // Ensure dailyCompletions exists (backward compatibility)
            const completions = habit.dailyCompletions || [];
            
            // Don't mark if already completed today
            if (completions.some(completion => 
              new Date(completion).toDateString() === today
            )) {
              return habit;
            }
            
            const oldLevel = get().getItemLevel(habit.xp);
            const newXP = habit.xp + 10; // Gain XP for completion
            const newLevel = get().getItemLevel(newXP);
            
            if (newLevel > oldLevel) {
              const event: LevelUpEvent = {
                id: generateId(),
                type: "Habit",
                name: habit.name,
                oldLevel,
                newLevel,
                timestamp: Date.now()
              };
              setTimeout(() => {
                set(state => ({
                  levelUpEvents: [...state.levelUpEvents, event]
                }));
              }, 100);
            }
            
            return {
              ...habit,
              xp: newXP,
              dailyCompletions: [...completions, new Date().toISOString()]
            };
          }
          return habit;
        })
      }));
      get().calculateOverallLevel();
    },
    
    unmarkHabitComplete: (id: string) => {
      const today = new Date().toDateString();
      set(state => ({
        habits: state.habits.map(habit => {
          if (habit.id === id) {
            // Ensure dailyCompletions exists (backward compatibility)
            const completions = habit.dailyCompletions || [];
            const updatedCompletions = completions.filter(completion => 
              new Date(completion).toDateString() !== today
            );
            
            const newXP = Math.max(0, habit.xp - 10); // Lose XP for unmarking
            
            return {
              ...habit,
              xp: newXP,
              dailyCompletions: updatedCompletions
            };
          }
          return habit;
        })
      }));
      get().calculateOverallLevel();
    },
    
    // Subject actions
    addSubject: (name: string) => {
      const subject: Subject = {
        id: generateId(),
        name,
        xp: 0,
        grades: [],
        createdAt: new Date().toISOString()
      };
      set(state => ({ subjects: [...state.subjects, subject] }));
      get().calculateOverallLevel();
    },
    
    removeSubject: (id: string) => {
      set(state => ({ subjects: state.subjects.filter(s => s.id !== id) }));
      get().calculateOverallLevel();
    },
    
    addGrade: (subjectId: string, scored: number, total: number) => {
      set(state => ({
        subjects: state.subjects.map(subject => {
          if (subject.id === subjectId) {
            const oldLevel = get().getItemLevel(subject.xp);
            const percentage = (scored / total) * 100;
            const xpGain = Math.floor(percentage * 2); // 2 XP per percentage point
            const newXP = subject.xp + xpGain;
            const newLevel = get().getItemLevel(newXP);
            
            if (newLevel > oldLevel) {
              const event: LevelUpEvent = {
                id: generateId(),
                type: "Subject",
                name: subject.name,
                oldLevel,
                newLevel,
                timestamp: Date.now()
              };
              setTimeout(() => {
                set(state => ({
                  levelUpEvents: [...state.levelUpEvents, event]
                }));
              }, 100);
            }
            
            const newGrade: Grade = {
              scored,
              total,
              date: new Date().toISOString()
            };
            
            return { 
              ...subject, 
              grades: [...subject.grades, newGrade],
              xp: newXP
            };
          }
          return subject;
        })
      }));
      get().calculateOverallLevel();
    },
    
    // Goal actions
    addGoal: (goalData, customDeadline?) => {
      let deadline: Date;
      
      if (customDeadline) {
        deadline = new Date(customDeadline);
      } else {
        deadline = new Date();
        if (goalData.type === "weekly") {
          deadline.setDate(deadline.getDate() + 7);
        } else {
          deadline.setMonth(deadline.getMonth() + 1);
        }
      }
      
      const goal: Goal = {
        id: generateId(),
        ...goalData,
        currentValue: 0,
        completed: false,
        createdAt: new Date().toISOString(),
        deadline: deadline.toISOString()
      };
      set(state => ({ goals: [...state.goals, goal] }));
      get().calculateOverallLevel();
    },
    
    removeGoal: (id: string) => {
      set(state => ({ goals: state.goals.filter(g => g.id !== id) }));
      get().calculateOverallLevel();
    },
    
    updateGoalProgress: (id: string, increment: number) => {
      set(state => ({
        goals: state.goals.map(goal => {
          if (goal.id === id && !goal.completed) {
            return { 
              ...goal, 
              currentValue: Math.min(goal.targetValue, goal.currentValue + increment)
            };
          }
          return goal;
        })
      }));
      get().calculateOverallLevel();
    },
    
    completeGoal: (id: string) => {
      set(state => ({
        goals: state.goals.map(goal => {
          if (goal.id === id) {
            const event: LevelUpEvent = {
              id: generateId(),
              type: "Goal",
              name: goal.title,
              oldLevel: 0,
              newLevel: 1,
              timestamp: Date.now()
            };
            setTimeout(() => {
              set(state => ({
                levelUpEvents: [...state.levelUpEvents, event]
              }));
            }, 100);
            
            return { ...goal, completed: true, currentValue: goal.targetValue };
          }
          return goal;
        })
      }));
      get().calculateOverallLevel();
    },
    
    // Book actions
    addBook: (bookData) => {
      const book: Book = {
        id: generateId(),
        ...bookData,
        currentPage: 0,
        completed: false,
        createdAt: new Date().toISOString()
      };
      set(state => ({ books: [...state.books, book] }));
      get().calculateOverallLevel();
    },
    
    removeBook: (id: string) => {
      set(state => ({ books: state.books.filter(b => b.id !== id) }));
      get().calculateOverallLevel();
    },
    
    updateBookProgress: (id: string, pages: number) => {
      set(state => ({
        books: state.books.map(book => {
          if (book.id === id && !book.completed) {
            return { 
              ...book, 
              currentPage: Math.min(book.totalPages, book.currentPage + pages)
            };
          }
          return book;
        })
      }));
      get().calculateOverallLevel();
    },
    
    completeBook: (id: string) => {
      set(state => ({
        books: state.books.map(book => {
          if (book.id === id) {
            const event: LevelUpEvent = {
              id: generateId(),
              type: "Book",
              name: book.title,
              oldLevel: 0,
              newLevel: 1,
              timestamp: Date.now()
            };
            setTimeout(() => {
              set(state => ({
                levelUpEvents: [...state.levelUpEvents, event]
              }));
            }, 100);
            
            return { 
              ...book, 
              completed: true, 
              currentPage: book.totalPages,
              completedAt: new Date().toISOString()
            };
          }
          return book;
        })
      }));
      get().calculateOverallLevel();
    },
    
    // Social media actions
    setSocialMediaLimit: (limit: number) => {
      set(state => ({
        socialMediaData: { ...state.socialMediaData, dailyLimit: limit }
      }));
      get().calculateOverallLevel();
    },
    
    logSocialMediaTime: (minutes: number) => {
      const today = new Date().toDateString();
      set(state => {
        const existingUsage = state.socialMediaData.dailyUsage.find(
          usage => new Date(usage.date).toDateString() === today
        );
        
        let newDailyUsage;
        let xpChange = 0;
        
        if (existingUsage) {
          newDailyUsage = state.socialMediaData.dailyUsage.map(usage => 
            new Date(usage.date).toDateString() === today
              ? { ...usage, minutes }
              : usage
          );
        } else {
          newDailyUsage = [...state.socialMediaData.dailyUsage, { date: today, minutes }];
        }
        
        // Calculate XP change
        if (minutes <= state.socialMediaData.dailyLimit) {
          xpChange = 10; // Gained discipline
        } else {
          xpChange = -15; // Lost discipline
        }
        
        const oldLevel = get().getItemLevel(state.socialMediaData.disciplineXP);
        const newXP = Math.max(0, state.socialMediaData.disciplineXP + xpChange);
        const newLevel = get().getItemLevel(newXP);
        
        if (newLevel > oldLevel) {
          const event: LevelUpEvent = {
            id: generateId(),
            type: "Discipline",
            name: "Social Media Control",
            oldLevel,
            newLevel,
            timestamp: Date.now()
          };
          setTimeout(() => {
            set(state => ({
              levelUpEvents: [...state.levelUpEvents, event]
            }));
          }, 100);
        }
        
        return {
          socialMediaData: {
            ...state.socialMediaData,
            dailyUsage: newDailyUsage,
            disciplineXP: newXP
          }
        };
      });
      get().calculateOverallLevel();
    },
    
    // Timetable actions
    addScheduleItem: (itemData) => {
      const item: ScheduleItem = {
        id: generateId(),
        ...itemData,
        completions: [],
        createdAt: new Date().toISOString()
      };
      set(state => ({ timetable: [...state.timetable, item] }));
      get().calculateOverallLevel();
    },
    
    removeScheduleItem: (id: string) => {
      set(state => ({ timetable: state.timetable.filter(item => item.id !== id) }));
      get().calculateOverallLevel();
    },
    
    completeScheduleItem: (id: string) => {
      const today = new Date().toDateString();
      set(state => ({
        timetable: state.timetable.map(item => {
          if (item.id === id) {
            // Don't complete if already completed today
            if (item.completions.some(completion => 
              new Date(completion).toDateString() === today
            )) {
              return item;
            }
            
            return {
              ...item,
              completions: [...item.completions, new Date().toISOString()]
            };
          }
          return item;
        })
      }));
      get().calculateOverallLevel();
    },
    
    // Saved tasks actions
    addSavedTask: (taskData) => {
      const task: SavedTask = {
        id: generateId(),
        ...taskData,
        createdAt: new Date().toISOString()
      };
      set(state => ({ savedTasks: [...state.savedTasks, task] }));
      // Save to localStorage
      setTimeout(() => {
        localStorage.setItem('life-rpg-saved-tasks', JSON.stringify(get().savedTasks));
      }, 0);
    },
    
    removeSavedTask: (id: string) => {
      set(state => ({ savedTasks: state.savedTasks.filter(t => t.id !== id) }));
      // Save to localStorage
      setTimeout(() => {
        localStorage.setItem('life-rpg-saved-tasks', JSON.stringify(get().savedTasks));
      }, 0);
    },
    
    updateSavedTask: (id: string, updates) => {
      set(state => ({
        savedTasks: state.savedTasks.map(task => 
          task.id === id ? { ...task, ...updates } : task
        )
      }));
      // Save to localStorage
      setTimeout(() => {
        localStorage.setItem('life-rpg-saved-tasks', JSON.stringify(get().savedTasks));
      }, 0);
    }
  }))
);
