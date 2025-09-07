import { useState } from "react";
import { useAuth } from "@/lib/stores/useAuth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Zap, Loader2 } from "lucide-react";

export default function LoginPage() {
  const { login, register, isLoading, error, clearError } = useAuth();
  const [isLoginMode, setIsLoginMode] = useState(true);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    clearError();
    
    if (!username.trim() || !password.trim()) {
      return;
    }

    try {
      if (isLoginMode) {
        await login(username, password);
      } else {
        await register(username, password);
      }
      
      // Redirect to dashboard on success
      window.location.href = "/";
    } catch (error) {
      // Error is handled by the store
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-md space-y-6">
        {/* Logo */}
        <div className="text-center space-y-2">
          <div className="flex items-center justify-center space-x-3">
            <Zap className="h-10 w-10 text-red-400 animate-pulse" />
            <div className="text-3xl font-bold bg-gradient-to-r from-red-400 via-red-300 to-red-500 bg-clip-text text-transparent">
              AVIRIZZ OS
            </div>
          </div>
          <p className="text-gray-400">Your personal growth operating system</p>
        </div>

        {/* Login/Register Card */}
        <Card className="bg-black/40 border-red-500/30">
          <CardHeader className="text-center">
            <CardTitle className="text-white">
              {isLoginMode ? "Welcome Back" : "Create Account"}
            </CardTitle>
            <CardDescription className="text-gray-400">
              {isLoginMode 
                ? "Sign in to continue your journey" 
                : "Start your personal growth adventure"
              }
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <Alert className="border-red-500/50 bg-red-500/10">
                  <AlertDescription className="text-red-400">
                    {error}
                  </AlertDescription>
                </Alert>
              )}
              
              <div className="space-y-2">
                <label htmlFor="username" className="text-sm text-gray-400">
                  Username
                </label>
                <Input
                  id="username"
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="bg-black/20 border-red-500/30 text-white placeholder:text-gray-500"
                  placeholder="Enter your username"
                  disabled={isLoading}
                  required
                />
              </div>
              
              <div className="space-y-2">
                <label htmlFor="password" className="text-sm text-gray-400">
                  Password
                </label>
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="bg-black/20 border-red-500/30 text-white placeholder:text-gray-500"
                  placeholder="Enter your password"
                  disabled={isLoading}
                  required
                />
              </div>
              
              <Button
                type="submit"
                className="w-full bg-red-600 hover:bg-red-700 text-white"
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    {isLoginMode ? "Signing In..." : "Creating Account..."}
                  </>
                ) : (
                  isLoginMode ? "Sign In" : "Create Account"
                )}
              </Button>
            </form>
            
            <div className="mt-6 text-center">
              <p className="text-gray-400 text-sm">
                {isLoginMode ? "Don't have an account?" : "Already have an account?"}
                <Button
                  variant="link"
                  onClick={() => {
                    setIsLoginMode(!isLoginMode);
                    clearError();
                    setUsername("");
                    setPassword("");
                  }}
                  className="text-red-400 hover:text-red-300 p-0 ml-2"
                  disabled={isLoading}
                >
                  {isLoginMode ? "Create one" : "Sign in"}
                </Button>
              </p>
            </div>
          </CardContent>
        </Card>
        
        {/* Demo Note */}
        <div className="text-center">
          <p className="text-xs text-gray-500">
            Your data syncs across devices with secure authentication.
          </p>
        </div>
      </div>
    </div>
  );
}