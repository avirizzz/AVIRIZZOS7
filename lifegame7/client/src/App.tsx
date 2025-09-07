import { useEffect } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import LevelUpNotification from "./components/LevelUpNotification";
import DashboardPage from "./pages/DashboardPage";
import HabitsPage from "./pages/HabitsPage";
import AcademicsPage from "./pages/AcademicsPage";
import GoalsPage from "./pages/GoalsPage";
import BooksPage from "./pages/BooksPage";
import SocialPage from "./pages/SocialPage";
import SchedulePage from "./pages/SchedulePage";
import ProfilePage from "./pages/ProfilePage";
import LoginPage from "./pages/LoginPage";
import { useGameData } from "./lib/stores/useGameData";
import { useAudio } from "./lib/stores/useAudio";
import { useAuth } from "./lib/stores/useAuth";
import "@fontsource/inter";

function App() {
  const { initializeData, calculateOverallLevel } = useGameData();
  const { setBackgroundMusic, setHitSound, setSuccessSound } = useAudio();
  const { checkAuth, isAuthenticated } = useAuth();

  useEffect(() => {
    // Check authentication status
    checkAuth();
    
    // Initialize game data from localStorage
    initializeData();
    
    // Calculate overall level on app start
    calculateOverallLevel();

    // Load audio files
    const bgMusic = new Audio('/sounds/background.mp3');
    const hitSfx = new Audio('/sounds/hit.mp3');
    const successSfx = new Audio('/sounds/success.mp3');
    
    bgMusic.loop = true;
    bgMusic.volume = 0.3;
    
    setBackgroundMusic(bgMusic);
    setHitSound(hitSfx);
    setSuccessSound(successSfx);
  }, []);

  return (
    <div className="w-screen h-screen relative overflow-hidden bg-black">
      {/* Video Background */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
        >
          <source src="/background-video.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        {/* Dark overlay for better text readability */}
        <div className="absolute inset-0 bg-black/30"></div>
      </div>

      {/* Navbar */}
      <Navbar />

      {/* Main Content */}
      <div className="relative z-10 w-full h-full pt-16 overflow-auto scrollbar-thin scrollbar-track-transparent scrollbar-thumb-red-500">
        <div className="p-4">
          <div className="max-w-7xl mx-auto">
            <Routes>
              <Route path="/login" element={!isAuthenticated ? <LoginPage /> : <Navigate to="/" />} />
              <Route path="/" element={isAuthenticated ? <DashboardPage /> : <Navigate to="/login" />} />
              <Route path="/habits" element={isAuthenticated ? <HabitsPage /> : <Navigate to="/login" />} />
              <Route path="/academics" element={isAuthenticated ? <AcademicsPage /> : <Navigate to="/login" />} />
              <Route path="/goals" element={isAuthenticated ? <GoalsPage /> : <Navigate to="/login" />} />
              <Route path="/books" element={isAuthenticated ? <BooksPage /> : <Navigate to="/login" />} />
              <Route path="/social" element={isAuthenticated ? <SocialPage /> : <Navigate to="/login" />} />
              <Route path="/schedule" element={isAuthenticated ? <SchedulePage /> : <Navigate to="/login" />} />
              <Route path="/profile" element={isAuthenticated ? <ProfilePage /> : <Navigate to="/login" />} />
            </Routes>
          </div>
        </div>
      </div>

      {/* Global Notifications */}
      <LevelUpNotification />
    </div>
  );
}

export default App;
