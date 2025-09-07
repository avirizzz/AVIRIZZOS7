import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useGameData } from "@/lib/stores/useGameData";
import { useAudio } from "@/lib/stores/useAudio";
import { useAuth } from "@/lib/stores/useAuth";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { 
  Gamepad2, 
  BookOpen, 
  Target, 
  Calendar, 
  Users, 
  GraduationCap, 
  Zap,
  Volume2,
  VolumeX,
  Crown,
  User,
  LogOut,
  Settings
} from "lucide-react";

export default function Navbar() {
  const location = useLocation();
  const { playerLevel } = useGameData();
  const { isMuted, toggleMute } = useAudio();
  const { user, isAuthenticated, logout } = useAuth();

  const navItems = [
    { path: "/", icon: Crown, label: "Dashboard", color: "text-red-400" },
    { path: "/habits", icon: Gamepad2, label: "Habits", color: "text-red-400" },
    { path: "/academics", icon: GraduationCap, label: "Academics", color: "text-red-400" },
    { path: "/goals", icon: Target, label: "Goals", color: "text-red-400" },
    { path: "/books", icon: BookOpen, label: "Books", color: "text-red-400" },
    { path: "/social", icon: Users, label: "Social", color: "text-red-400" },
    { path: "/schedule", icon: Calendar, label: "Schedule", color: "text-red-400" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/40 backdrop-blur-md border-b border-red-500/30">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo/Brand */}
          <Link to="/" className="flex items-center space-x-3">
            <Zap className="h-8 w-8 text-red-400 animate-pulse" />
            <div className="text-xl font-bold bg-gradient-to-r from-red-400 via-red-300 to-red-500 bg-clip-text text-transparent">
              AVIRIZZ OS
            </div>
          </Link>

          {/* Navigation Items */}
          <div className="flex items-center space-x-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              
              return (
                <Link key={item.path} to={item.path}>
                  <Button
                    variant="ghost"
                    size="sm"
                    className={`flex items-center space-x-2 transition-all duration-200 ${
                      isActive 
                        ? "bg-red-600/50 text-white shadow-lg shadow-red-500/25" 
                        : "text-gray-300 hover:text-white hover:bg-red-600/30"
                    }`}
                  >
                    <Icon className={`h-4 w-4 ${isActive ? "text-white" : item.color}`} />
                    <span className="hidden md:inline text-sm">{item.label}</span>
                  </Button>
                </Link>
              );
            })}
          </div>

          {/* Right Side Controls */}
          <div className="flex items-center space-x-3">
            {/* Player Level Badge */}
            <div className="flex items-center space-x-2 bg-red-600/30 rounded-full px-3 py-1 border border-red-400/50">
              <Crown className="h-4 w-4 text-red-400" />
              <span className="text-white text-sm font-bold">LVL {playerLevel}</span>
            </div>

            {/* Audio Toggle */}
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleMute}
              className="text-gray-300 hover:text-white hover:bg-red-600/30"
            >
              {isMuted ? (
                <VolumeX className="h-4 w-4" />
              ) : (
                <Volume2 className="h-4 w-4" />
              )}
            </Button>

            {/* Profile Menu */}
            {isAuthenticated && user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                    <Avatar className="h-8 w-8">
                      <AvatarFallback className="bg-red-600/30 border border-red-400/50 text-red-400 font-bold">
                        {user.username.substring(0, 2).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56 bg-black/90 border-red-500/30" align="end" forceMount>
                  <DropdownMenuLabel className="font-normal">
                    <div className="flex flex-col space-y-1">
                      <p className="text-sm font-medium leading-none text-white">{user.username}</p>
                      <p className="text-xs leading-none text-gray-400">Level {playerLevel}</p>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator className="bg-red-500/30" />
                  <DropdownMenuItem asChild>
                    <Link to="/profile" className="flex items-center cursor-pointer text-white hover:bg-red-600/20">
                      <User className="mr-2 h-4 w-4" />
                      Profile
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator className="bg-red-500/30" />
                  <DropdownMenuItem 
                    onClick={logout}
                    className="text-red-400 hover:bg-red-600/20 cursor-pointer"
                  >
                    <LogOut className="mr-2 h-4 w-4" />
                    Log out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Button asChild size="sm" className="bg-red-600 hover:bg-red-700 text-white">
                <Link to="/login">Sign In</Link>
              </Button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}