import { useState } from "react";
import { useLocation } from "wouter";
import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { Video, BookOpen, GraduationCap, Users } from "lucide-react";
import { motion } from "framer-motion";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [, setLocation] = useLocation();
  const { login } = useAuth();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const result = login(username, password);
    if (result.success) {
      if (result.role === 'super_admin' || result.role === 'admin') {
        setLocation('/dashboard');
      } else if (result.role === 'staff') {
        setLocation('/quick-access');
      } else {
        // Mock join a meeting for a student directly
        setLocation('/meeting/room?id=M1');
      }
    } else {
      setError(result.message || "Login failed");
    }
  };

  return (
    <div className="min-h-screen w-full flex bg-slate-50 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 z-0" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-accent/50 rounded-full blur-3xl translate-y-1/3 -translate-x-1/4 z-0" />

      {/* Left side branding (hidden on mobile) */}
      <div className="hidden lg:flex flex-col justify-between w-1/2 p-12 z-10 bg-primary text-primary-foreground relative overflow-hidden">
        {/* Background Image requested from AI */}
        <div className="absolute inset-0 z-0 opacity-20 mix-blend-overlay">
          <img 
            src={`${import.meta.env.BASE_URL}images/login-hero.png`} 
            alt="Hero background" 
            className="w-full h-full object-cover"
          />
        </div>
        
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-12">
            <div className="bg-white text-primary p-2 rounded-xl">
              <Video className="w-8 h-8" />
            </div>
            <span className="font-serif font-bold text-3xl tracking-tight">Skydo</span>
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl font-bold leading-tight mb-6">
              Academic <br/>Collaboration<br/>Platform.
            </h1>
            <p className="text-primary-foreground/80 text-lg max-w-md">
              A specialized remote presentation and collaboration environment tailored for schools and colleges.
            </p>
          </motion.div>
        </div>

        <div className="relative z-10 grid grid-cols-2 gap-6 mt-12">
          <div className="flex items-center gap-3">
            <BookOpen className="text-accent w-6 h-6" />
            <span>Interactive Classes</span>
          </div>
          <div className="flex items-center gap-3">
            <Users className="text-accent w-6 h-6" />
            <span>Seamless Q&A</span>
          </div>
          <div className="flex items-center gap-3">
            <GraduationCap className="text-accent w-6 h-6" />
            <span>Attendance Tracking</span>
          </div>
          <div className="flex items-center gap-3">
            <Video className="text-accent w-6 h-6" />
            <span>HQ Recording</span>
          </div>
        </div>
      </div>

      {/* Right side login form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 z-10">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
          className="w-full max-w-md"
        >
          {/* Mobile Logo */}
          <div className="flex lg:hidden items-center justify-center gap-3 mb-8">
            <div className="bg-primary text-primary-foreground p-2 rounded-xl">
              <Video className="w-6 h-6" />
            </div>
            <span className="font-serif font-bold text-2xl tracking-tight text-primary">Skydo</span>
          </div>

          <Card className="p-8 shadow-xl border-border/50 glass-panel">
            <div className="mb-8 text-center">
              <h2 className="text-2xl font-bold text-foreground mb-2">Welcome Back</h2>
              <p className="text-sm text-muted-foreground">Sign in to your academic portal</p>
            </div>

            <form onSubmit={handleLogin} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="username">Username / Student ID / Staff ID</Label>
                <Input 
                  id="username" 
                  placeholder="e.g. STU2024001 or admin01" 
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="h-12 text-base transition-all focus:ring-primary/20"
                  required
                />
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="password">Password</Label>
                  <a href="#" className="text-sm text-primary hover:underline font-medium">Forgot password?</a>
                </div>
                <Input 
                  id="password" 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="h-12 text-base transition-all focus:ring-primary/20"
                  required
                />
              </div>

              {error && (
                <div className="p-3 bg-destructive/10 text-destructive text-sm rounded-lg border border-destructive/20 text-center font-medium">
                  {error}
                </div>
              )}

              <Button type="submit" className="w-full h-12 text-lg font-semibold hover-elevate">
                Sign In
              </Button>
            </form>

            <div className="mt-8 pt-6 border-t text-center space-y-2">
              <p className="text-xs text-muted-foreground">Demo Accounts:</p>
              <div className="flex flex-wrap justify-center gap-2 text-xs">
                <span className="bg-secondary px-2 py-1 rounded">Admin: admin01</span>
                <span className="bg-secondary px-2 py-1 rounded">Staff: STAFF001</span>
                <span className="bg-secondary px-2 py-1 rounded">Student: STU2024001</span>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
