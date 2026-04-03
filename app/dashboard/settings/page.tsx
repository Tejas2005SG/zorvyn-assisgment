"use client";

import { useEffect, useState } from "react";
import { 
  User, 
  Mail, 
  Bell, 
  Shield, 
  Moon, 
  Sun, 
  Monitor, 
  Globe, 
  Keyboard 
} from "lucide-react";
import { toast } from "@/components/ui/sonner";

import { PageHeader } from "@/components/dashboard/PageHeader";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

export default function SettingsPage() {
  const [theme, setTheme] = useState<"light" | "dark" | "system">("light");
  const [activeTab, setActiveTab] = useState("general");
  
  // Settings States
  const [backupsEnabled, setBackupsEnabled] = useState(true);
  const [emailNotif, setEmailNotif] = useState(true);
  const [pushNotif, setPushNotif] = useState(false);

  // Switch Component
  const Switch = ({ checked, onChange }: { checked: boolean; onChange: () => void }) => (
    <button
      onClick={onChange}
      className={cn(
        "relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
        checked ? "bg-primary" : "bg-muted"
      )}
    >
      <span
        className={cn(
          "pointer-events-none block h-4 w-4 rounded-full bg-white shadow-lg ring-0 transition-transform",
          checked ? "translate-x-6" : "translate-x-1"
        )}
      />
    </button>
  );

  // Load theme from localStorage and match document class
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") as "light" | "dark" | "system" | null;
    if (savedTheme) {
      setTheme(savedTheme);
      if (savedTheme === "dark") {
        document.documentElement.classList.add("dark");
      } else if (savedTheme === "light") {
        document.documentElement.classList.remove("dark");
      }
    } else {
      setTheme("light");
    }
  }, []);

  const toggleTheme = (newTheme: "light" | "dark" | "system") => {
    if (theme === newTheme) return;
    
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
    
    if (newTheme === "dark") {
      document.documentElement.classList.add("dark");
    } else if (newTheme === "light") {
      document.documentElement.classList.remove("dark");
    } else {
      const isDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
      if (isDark) {
        document.documentElement.classList.add("dark");
      } else {
        document.documentElement.classList.remove("dark");
      }
    }
    
    const themeLabels = { light: "Light", dark: "Dark", system: "System" };
    toast.success(`Theme changed to ${themeLabels[newTheme]}`, {
      description: newTheme === "system" 
        ? "Theme will follow your system preferences." 
        : `Dashboard is now in ${newTheme} mode.`,
    });
  };

  // Profile States
  const [fullName, setFullName] = useState("Tejas");
  const [email, setEmail] = useState("tejas@zorvyn.com");
  const [bio, setBio] = useState("Financial analyst focusing on corporate treasury management.");

  const handleSaveProfile = () => {
    // In a real app, this would hit an API
    toast.success("Profile updated", {
      description: "Your profile information has been saved.",
    });
  };

  const tabs = [
    { id: "general", label: "General", icon: User },
    { id: "notifications", label: "Notifications", icon: Bell },
    { id: "security", label: "Security", icon: Shield },
    { id: "appearance", label: "Appearance", icon: Moon },
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-3 duration-500">
      <PageHeader
        title="Settings"
        description="Manage your account preferences and customize your dashboard experience."
      />

      <div className="flex flex-col gap-8 md:flex-row">
        {/* Navigation Sidebar */}
        <aside className="w-full shrink-0 md:w-64">
          <nav className="flex flex-row gap-1 border-b border-border py-2 overflow-x-auto md:flex-col md:border-b-0 md:py-0">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all whitespace-nowrap",
                  activeTab === tab.id
                    ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
              >
                <tab.icon className={cn("h-4 w-4 shrink-0", activeTab === tab.id ? "text-primary-foreground" : "text-muted-foreground")} />
                {tab.label}
              </button>
            ))}
          </nav>
        </aside>

        {/* Content Area */}
        <div className="flex-1 space-y-6">
          {activeTab === "general" && (
            <Card className="border-border/80 bg-card/95">
              <CardHeader>
                <CardTitle>Profile Details</CardTitle>
                <CardDescription>
                  Update your personal information and how others see you.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <label className="text-sm font-medium text-muted-foreground">Full Name</label>
                    <div className="flex items-center gap-2 rounded-xl border border-border bg-muted/30 px-3 py-1.5 focus-within:ring-2 focus-within:ring-primary/20 focus-within:border-primary/50 transition-all">
                      <User className="h-4 w-4 text-muted-foreground" />
                      <input 
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="w-full bg-transparent text-sm border-none outline-none focus:ring-0"
                        placeholder="Your full name"
                      />
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-sm font-medium text-muted-foreground">Email Address</label>
                    <div className="flex items-center gap-2 rounded-xl border border-border bg-muted/30 px-3 py-1.5 focus-within:ring-2 focus-within:ring-primary/20 focus-within:border-primary/50 transition-all">
                      <Mail className="h-4 w-4 text-muted-foreground" />
                      <input 
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full bg-transparent text-sm border-none outline-none focus:ring-0"
                        placeholder="your@email.com"
                      />
                    </div>
                  </div>
                </div>
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-muted-foreground">Bio</label>
                  <textarea 
                    className="w-full min-h-[100px] rounded-xl border border-border bg-muted/30 px-3 py-2.5 text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary/50 outline-none transition-all"
                    placeholder="Brief description about yourself"
                    value={bio}
                    onChange={(e) => setBio(e.target.value)}
                  />
                </div>
                <div className="flex justify-end pt-4">
                  <Button onClick={handleSaveProfile}>Save Changes</Button>
                </div>
              </CardContent>
            </Card>
          )}

          {activeTab === "appearance" && (
            <Card className="border-border/80 bg-card/95">
              <CardHeader>
                <CardTitle>Appearance</CardTitle>
                <CardDescription>
                  Customize how your dashboard looks.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <label className="text-sm font-medium text-muted-foreground">Theme Mode</label>
                  <div className="grid gap-4 sm:grid-cols-3">
                    <button
                      onClick={() => toggleTheme("light")}
                      className={cn(
                        "group relative flex flex-col items-center gap-3 rounded-2xl border p-5 transition-all hover:bg-muted/50",
                        theme === "light" ? "border-primary bg-primary/5 ring-1 ring-primary" : "border-border bg-muted/20"
                      )}
                    >
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-border bg-background text-foreground shadow-sm transition-transform group-hover:scale-105">
                        <Sun className="h-6 w-6" />
                      </div>
                      <span className={cn("text-xs font-bold uppercase tracking-wider", theme === "light" ? "text-primary" : "text-muted-foreground")}>Light</span>
                    </button>

                    <button
                      onClick={() => toggleTheme("dark")}
                      className={cn(
                        "group relative flex flex-col items-center gap-3 rounded-2xl border p-5 transition-all hover:bg-muted/50",
                        theme === "dark" ? "border-primary bg-primary/5 ring-1 ring-primary" : "border-border bg-muted/20"
                      )}
                    >
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-border bg-slate-900 text-slate-200 shadow-sm transition-transform group-hover:scale-105">
                        <Moon className="h-6 w-6" />
                      </div>
                      <span className={cn("text-xs font-bold uppercase tracking-wider", theme === "dark" ? "text-primary" : "text-muted-foreground")}>Dark</span>
                    </button>

                    <button
                      onClick={() => toggleTheme("system")}
                      className={cn(
                        "group relative flex flex-col items-center gap-3 rounded-2xl border p-5 transition-all hover:bg-muted/50",
                        theme === "system" ? "border-primary bg-primary/5 ring-1 ring-primary" : "border-border bg-muted/20"
                      )}
                    >
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-border bg-muted/50 text-foreground shadow-sm transition-transform group-hover:scale-105">
                        <Monitor className="h-6 w-6" />
                      </div>
                      <span className={cn("text-xs font-bold uppercase tracking-wider", theme === "system" ? "text-primary" : "text-muted-foreground")}>System</span>
                    </button>
                  </div>
                </div>

                <Separator />

                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <p className="text-sm font-medium">Automatic Backups</p>
                      <p className="text-xs text-muted-foreground">Automatically save your session changes.</p>
                    </div>
                    <Switch 
                      checked={backupsEnabled} 
                      onChange={() => {
                        setBackupsEnabled(!backupsEnabled);
                        toast.success(backupsEnabled ? "Backups disabled" : "Backups enabled", {
                          description: backupsEnabled 
                            ? "Automatic session backups have been turned off." 
                            : "Your session changes will be saved automatically.",
                        });
                      }} 
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {activeTab === "notifications" && (
            <Card className="border-border/80 bg-card/95">
              <CardHeader>
                <CardTitle>Notifications</CardTitle>
                <CardDescription>
                  Configure how and when you want to be notified.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <p className="text-sm font-medium">Email Notifications</p>
                      <p className="text-xs text-muted-foreground">Daily reports and transaction summaries.</p>
                    </div>
                    <Switch 
                      checked={emailNotif} 
                      onChange={() => {
                        setEmailNotif(!emailNotif);
                        toast.success(emailNotif ? "Email notifications disabled" : "Email notifications enabled", {
                          description: emailNotif 
                            ? "You will no longer receive email notifications." 
                            : "You will receive daily reports and summaries.",
                        });
                      }} 
                    />
                  </div>
                  <Separator />
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <p className="text-sm font-medium">Push Notifications</p>
                      <p className="text-xs text-muted-foreground">Alerts for unusual transaction activity.</p>
                    </div>
                    <Switch 
                      checked={pushNotif} 
                      onChange={() => {
                        setPushNotif(!pushNotif);
                        toast.success(pushNotif ? "Push notifications disabled" : "Push notifications enabled", {
                          description: pushNotif 
                            ? "You will no longer receive push alerts." 
                            : "You will be alerted about unusual activity.",
                        });
                      }} 
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {activeTab === "security" && (
            <Card className="border-border/80 bg-card/95">
              <CardHeader>
                <CardTitle>Security</CardTitle>
                <CardDescription>
                  Protect your account with advanced security features.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-1.5 px-4 py-3 rounded-xl border border-emerald-500/20 bg-emerald-500/5">
                  <div className="flex items-center gap-2">
                    <Shield className="h-4 w-4 text-emerald-600" />
                    <p className="text-sm font-bold text-emerald-800">Two-factor authentication is active</p>
                  </div>
                  <p className="text-xs text-emerald-700/80">Your account is highly secure.</p>
                </div>

                <div className="space-y-4 pt-2">
                  <Button variant="outline" className="w-full justify-start gap-3">
                    <Keyboard className="h-4 w-4" />
                    Change Password
                  </Button>
                  <Button variant="outline" className="w-full justify-start gap-3 text-rose-600 hover:bg-rose-500/10 hover:text-rose-600 border-rose-500/20">
                    <Monitor className="h-4 w-4" />
                    Manage Devices
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}

