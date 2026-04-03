"use client";

import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  Building,
  Building2,
  CheckCircle2,
  Clock3,
  FileCheck2,
  Globe2,
  Layers,
  Lock,
  Moon,
  Rocket,
  ShieldCheck,
  Sparkles,
  Sun,
  TrendingUp,
  Users,
  Wallet,
  Zap,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import DarkVeil from "@/components/DarkVeil";

const metrics = [
  { label: "Clients served", value: "600+", icon: Users, delay: 0 },
  { label: "Daily transactions", value: "40K+", icon: TrendingUp, delay: 100 },
  { label: "Regions covered", value: "25+", icon: Globe2, delay: 200 },
  { label: "Uptime", value: "99.9%", icon: ShieldCheck, delay: 300 },
];

const trustBadges = ["SOC 2 Type II", "ISO 27001", "GDPR", "PCI DSS"];

// Animated counter component
function AnimatedCounter({ value, duration = 2000 }: { value: string; duration?: number }) {
  const [displayValue, setDisplayValue] = useState("0");
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    const numericValue = parseInt(value.replace(/\D/g, ""));
    const suffix = value.replace(/[0-9]/g, "");
    const steps = 60;
    const increment = numericValue / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= numericValue) {
        setDisplayValue(value);
        clearInterval(timer);
      } else {
        setDisplayValue(Math.floor(current) + suffix);
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [isVisible, value, duration]);

  return <span ref={ref}>{displayValue}</span>;
}

// Floating particles component
function FloatingParticles() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {[...Array(6)].map((_, i) => (
        <div
          key={i}
          className="absolute w-2 h-2 rounded-full bg-primary/30 animate-float"
          style={{
            left: `${15 + i * 15}%`,
            top: `${20 + (i % 3) * 25}%`,
            animationDelay: `${i * 0.5}s`,
            animationDuration: `${3 + i * 0.5}s`,
          }}
        />
      ))}
    </div>
  );
}

// Animated icon wrapper
function AnimatedIcon({ 
  icon: Icon, 
  animationType = "float",
  delay = 0 
}: { 
  icon: React.ElementType; 
  animationType?: "float" | "pulse" | "bounce";
  delay?: number;
}) {
  const animationClass = {
    float: "animate-float",
    pulse: "animate-scale-pulse",
    bounce: "animate-bounce-subtle",
  }[animationType];

  return (
    <div 
      className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-all duration-500 group-hover:bg-primary group-hover:text-primary-foreground group-hover:shadow-lg group-hover:shadow-primary/25 ${animationClass}`}
      style={{ animationDelay: `${delay}ms` }}
    >
      <Icon className="h-6 w-6 transition-transform duration-300 group-hover:scale-110" />
    </div>
  );
}

// Glowing orb background
function GlowingOrbs() {
  return (
    <>
      <div className="absolute top-1/4 left-1/4 w-96 h-96 glowing-orb animate-float" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 glowing-orb animate-float-delay-2" style={{ background: 'radial-gradient(circle, var(--accent), transparent 70%)' }} />
      <div className="absolute top-1/2 right-1/3 w-64 h-64 glowing-orb animate-float-delay-1" style={{ background: 'radial-gradient(circle, var(--chart-2), transparent 70%)' }} />
    </>
  );
}

export default function LandingPage() {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const savedTheme = localStorage.getItem("theme") as "light" | "dark" | null;
    if (savedTheme === "dark") {
      setTheme("dark");
      document.documentElement.classList.add("dark");
    } else {
      setTheme("light");
      document.documentElement.classList.remove("dark");
    }
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
    if (newTheme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      {/* Navigation */}
      <header className="fixed inset-x-0 top-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center group overflow-hidden">
            <img 
              src="/logo.png" 
              alt="Zorvyn Fintech" 
              className="h-10 w-auto object-contain transition-transform duration-300 group-hover:scale-105" 
            />
          </Link>

          <nav className="hidden items-center gap-8 text-sm text-muted-foreground md:flex">
            <a href="#features" className="transition-colors hover:text-foreground relative after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-primary after:transition-all hover:after:w-full">
              Features
            </a>
            <a href="#solutions" className="transition-colors hover:text-foreground relative after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-primary after:transition-all hover:after:w-full">
              Solutions
            </a>
            <a href="#about" className="transition-colors hover:text-foreground relative after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-primary after:transition-all hover:after:w-full">
              About
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <button
              onClick={toggleTheme}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-muted/50 text-muted-foreground transition-all duration-300 hover:bg-muted hover:text-foreground hover:scale-110 hover:rotate-12"
              aria-label="Toggle theme"
            >
              {theme === "light" ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
            </button>
            <Button asChild className="transition-transform duration-300 hover:scale-105">
              <Link href="/dashboard">Open dashboard</Link>
            </Button>
          </div>
        </div>
      </header>

      <main className="pt-20">
        {/* Hero Section - Completely Redesigned */}
        <section className="relative min-h-[90vh] flex items-center overflow-hidden border-b border-border/50">
          
          <div className="absolute inset-0 z-0 overflow-hidden bg-background">
            <div className="absolute inset-0 opacity-80 dark:opacity-100 invert dark:invert-0 grayscale dark:grayscale-0">
              <DarkVeil
                hueShift={220} // matches the primary blue hue closely
                noiseIntensity={0}
                scanlineIntensity={0}
                speed={0.5}
                scanlineFrequency={0}
                warpAmount={0.3}
                resolutionScale={1}
              />
            </div>
            {/* Overlay to enforce globals.css blue color on the waves */}
            <div className="absolute inset-0 bg-primary mix-blend-color dark:mix-blend-overlay opacity-100 dark:opacity-50 pointer-events-none" />
            <div className="absolute inset-0 bg-gradient-to-b from-background/20 via-transparent to-background pointer-events-none" />
          </div>

          <div className="relative z-10 mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-32">
            <div className="mx-auto max-w-4xl text-center">
              {/* Animated badge */}
              <div className={`inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/5 px-4 py-2 mb-8 ${mounted ? 'animate-fade-in-up' : 'opacity-0'}`}>
                <Sparkles className="h-4 w-4 text-primary animate-scale-pulse" />
                <span className="text-sm font-medium text-primary">Trusted by 600+ companies worldwide</span>
              </div>
              
              {/* Main heading with gradient */}
              <h1 className={`text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl ${mounted ? 'animate-fade-in-up delay-100' : 'opacity-0'}`}>
                Financial infrastructure for{" "}
                <span className="bg-gradient-to-r from-primary via-chart-2 to-accent bg-clip-text text-transparent animate-gradient">
                  modern operators
                </span>
              </h1>
              
              <p className={`mx-auto mt-8 max-w-2xl text-xl text-muted-foreground leading-relaxed ${mounted ? 'animate-fade-in-up delay-200' : 'opacity-0'}`}>
                Secure, compliant, and intelligent systems for budgeting, payments, 
                compliance, and real-time visibility.
              </p>
              
              {/* CTA buttons with hover effects */}
              <div className={`mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row ${mounted ? 'animate-fade-in-up delay-300' : 'opacity-0'}`}>
                <Button size="lg" className="gap-2 px-8 py-6 text-lg relative overflow-hidden group" asChild>
                  <Link href="/dashboard">
                    <span className="relative z-10 flex items-center gap-2">
                      Dashboard
                      <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                    </span>
                    <div className="absolute inset-0 bg-gradient-to-r from-primary to-chart-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" className="px-8 py-6 text-lg border-2 hover:border-primary hover:bg-primary/5 transition-all duration-300" asChild>
                  <a href="#features">Learn more</a>
                </Button>
              </div>

              {/* Animated trust badges */}
              <div className={`mt-16 flex flex-wrap items-center justify-center gap-3 ${mounted ? 'animate-fade-in-up delay-400' : 'opacity-0'}`}>
                {trustBadges.map((badge, i) => (
                  <div
                    key={badge}
                    className="group rounded-full border border-border bg-card/80 backdrop-blur-sm px-4 py-2 text-sm text-muted-foreground transition-all duration-300 hover:border-primary hover:bg-primary/5 hover:text-primary cursor-default"
                    style={{ animationDelay: `${500 + i * 100}ms` }}
                  >
                    <span className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-primary" />
                      {badge}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Animated metrics row */}
            <div className={`mx-auto mt-20 grid max-w-4xl grid-cols-2 gap-4 sm:grid-cols-4 ${mounted ? 'animate-fade-in-up delay-500' : 'opacity-0'}`}>
              {metrics.map((metric, i) => (
                <div
                  key={metric.label}
                  className="group relative rounded-2xl border border-border bg-card/50 p-6 text-center backdrop-blur-sm transition-all duration-500 hover:border-primary/50 hover:bg-card hover:shadow-xl hover:shadow-primary/5 hover:-translate-y-1 card-shine"
                  style={{ animationDelay: `${600 + i * 100}ms` }}
                >
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <metric.icon className="mx-auto h-6 w-6 text-primary transition-transform duration-300 group-hover:scale-125 animate-bounce-subtle" style={{ animationDelay: `${i * 200}ms` }} />
                  <p className="mt-3 text-3xl font-bold bg-gradient-to-r from-foreground to-muted-foreground bg-clip-text">
                    <AnimatedCounter value={metric.value} />
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">{metric.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Scroll indicator */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce-subtle">
            <span className="text-xs text-muted-foreground">Scroll to explore</span>
            <div className="w-6 h-10 rounded-full border-2 border-muted-foreground/30 flex justify-center pt-2">
              <div className="w-1.5 h-3 rounded-full bg-primary animate-bounce" />
            </div>
          </div>
        </section>

        {/* Bento Grid Section */}
        <section id="features" className="py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <Badge variant="secondary" className="mb-4 animate-fade-in-scale">Platform</Badge>
              <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                Everything you need to scale
              </h2>
              <p className="mt-4 text-muted-foreground">
                Built for every stage of growth with enterprise-grade capabilities.
              </p>
            </div>

            {/* Bento Grid with Animations */}
            <div className="mt-16 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {/* Large card - Solutions */}
              <div className="group relative overflow-hidden rounded-3xl border border-border bg-card p-8 md:col-span-2 lg:row-span-2 transition-all duration-500 hover:border-primary/30 hover:shadow-2xl hover:shadow-primary/5 card-shine">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl group-hover:bg-primary/10 transition-colors duration-500" />
                <div className="relative">
                  <Badge variant="outline" className="mb-4 transition-colors group-hover:border-primary group-hover:text-primary">Solutions</Badge>
                  <h3 className="text-2xl font-semibold">Built for every stage of growth</h3>
                  <p className="mt-3 max-w-lg text-muted-foreground">
                    Clear positioning for startups, SMEs, and enterprise teams with tailored infrastructure.
                  </p>
                  
                  <div className="mt-8 grid gap-4 sm:grid-cols-3">
                    {/* Startups */}
                    <div className="group/card relative overflow-hidden rounded-2xl border border-border bg-background/40 p-4 flex flex-col items-center justify-center transition-all duration-500 hover:bg-primary/5 hover:border-primary/30 hover:-translate-y-1 hover:shadow-lg">
                      <div className="relative w-full h-32 flex items-center justify-center">
                        {/* Launch streak */}
                        <div className="absolute bottom-0 w-8 h-20 bg-gradient-to-t from-transparent to-primary/20 rounded-t-full scale-y-0 group-hover/card:scale-y-100 transition-transform duration-700 origin-bottom" />
                        
                        {/* Rocket */}
                        <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-all duration-500 group-hover/card:bg-primary group-hover/card:text-primary-foreground group-hover/card:shadow-lg group-hover/card:shadow-primary/30 animate-float">
                          <Rocket className="h-7 w-7 transition-transform duration-500 group-hover/card:-translate-y-2 group-hover/card:scale-110" />
                        </div>

                        {/* Floating stars/particles */}
                        <div className="absolute top-4 left-6 h-2 w-2 rounded-full bg-accent/40 animate-pulse-glow group-hover/card:animate-bounce-subtle" />
                        <div className="absolute bottom-8 right-6 h-3 w-3 rounded-full bg-chart-2/40 animate-pulse-glow group-hover/card:animate-bounce-subtle" style={{ animationDelay: "0.5s" }} />
                      </div>
                      <h4 className="mt-2 font-semibold text-center transition-colors group-hover/card:text-primary">Startups</h4>
                    </div>

                    {/* SMEs */}
                    <div className="group/card relative overflow-hidden rounded-2xl border border-border bg-background/40 p-4 flex flex-col items-center justify-center transition-all duration-500 hover:bg-primary/5 hover:border-primary/30 hover:-translate-y-1 hover:shadow-lg" style={{ animationDelay: "100ms" }}>
                      <div className="relative w-full h-32 flex items-center justify-center">
                        {/* Growth rings */}
                        <div className="absolute inset-0 m-auto h-20 w-20 rounded-full border-2 border-primary/20 scale-50 opacity-0 group-hover/card:animate-[ripple_2s_linear_infinite]" />
                        <div className="absolute inset-0 m-auto h-20 w-20 rounded-full border-2 border-primary/20 scale-50 opacity-0 group-hover/card:animate-[ripple_2s_linear_infinite]" style={{ animationDelay: "1s" }} />

                        {/* Nodes mapping */}
                        <div className="absolute left-6 top-1/2 w-3 h-3 -translate-y-1/2 rounded-full bg-accent/40 group-hover/card:bg-accent/80 transition-colors animate-pulse" />
                        <div className="absolute right-6 top-1/2 w-3 h-3 -translate-y-1/2 rounded-full bg-chart-2/40 group-hover/card:bg-chart-2/80 transition-colors animate-pulse" style={{ animationDelay: "0.5s" }} />
                        
                        {/* Connection lines */}
                        <div className="absolute left-8 top-1/2 w-[calc(50%-2rem)] h-px bg-gradient-to-r from-accent/0 to-primary/30 group-hover/card:from-accent/40 transition-colors" />
                        <div className="absolute right-8 top-1/2 w-[calc(50%-2rem)] h-px bg-gradient-to-l from-chart-2/0 to-primary/30 group-hover/card:from-chart-2/40 transition-colors" />

                        <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-all duration-500 group-hover/card:bg-primary group-hover/card:text-primary-foreground group-hover/card:shadow-lg group-hover/card:shadow-primary/30 group-hover/card:scale-110">
                          <Building2 className="h-7 w-7" />
                        </div>
                      </div>
                      <h4 className="mt-2 font-semibold text-center transition-colors group-hover/card:text-primary">SMEs</h4>
                    </div>

                    {/* Enterprise */}
                    <div className="group/card relative overflow-hidden rounded-2xl border border-border bg-background/40 p-4 flex flex-col items-center justify-center transition-all duration-500 hover:bg-primary/5 hover:border-primary/30 hover:-translate-y-1 hover:shadow-lg" style={{ animationDelay: "200ms" }}>
                      <div className="relative w-full h-32 flex items-center justify-center">
                        {/* Grid / Network lines */}
                        <div className="absolute inset-0 bg-[linear-gradient(to_right,var(--border)_1.5px,transparent_1.5px),linear-gradient(to_bottom,var(--border)_1.5px,transparent_1.5px)] bg-[size:1rem_1rem] [mask-image:radial-gradient(ellipse_70%_70%_at_50%_50%,#000_20%,transparent_100%)] opacity-20 group-hover/card:opacity-60 transition-opacity duration-700" />

                        {/* Orbiting Nodes */}
                        <div className="absolute inset-0 m-auto h-24 w-24 animate-spin-slow">
                          <div className="absolute -top-1 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full border-2 border-primary bg-background shadow-md shadow-primary/20" />
                          <div className="absolute -bottom-1 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full border-2 border-accent bg-background shadow-md shadow-accent/20" />
                        </div>

                        <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-all duration-500 group-hover/card:bg-primary group-hover/card:text-primary-foreground group-hover/card:shadow-lg group-hover/card:shadow-primary/30 animate-pulse-glow">
                          <Building className="h-7 w-7" />
                        </div>
                      </div>
                      <h4 className="mt-2 font-semibold text-center transition-colors group-hover/card:text-primary">Enterprise</h4>
                    </div>
                  </div>
                </div>
              </div>

              {/* Process Cards - Custom Animated visual-only grids */}
              
              {/* Connect */}
              <div className="group relative overflow-hidden rounded-3xl border border-border bg-card p-6 flex flex-col transition-all duration-500 hover:border-primary/30 hover:shadow-xl card-shine">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute -top-10 -right-10 w-32 h-32 rounded-full bg-primary/5 group-hover:bg-primary/10 group-hover:scale-150 transition-all duration-700" />
                
                <div className="relative z-10 flex items-center justify-between">
                  <h3 className="text-xl font-bold group-hover:text-primary transition-colors">Connect</h3>
                  <span className="text-sm font-bold text-primary/30 group-hover:text-primary transition-colors">01</span>
                </div>
                
                <div className="relative flex-1 min-h-[160px] mt-2 flex items-center justify-center">
                  <div className="absolute top-1/4 left-[15%] h-8 w-8 rounded-full bg-primary/20 flex items-center justify-center animate-bounce-subtle">
                    <div className="h-3 w-3 rounded-full bg-primary animate-pulse" />
                  </div>
                  <div className="absolute top-1/3 right-[15%] h-10 w-10 rounded-full bg-accent/20 flex items-center justify-center animate-bounce-subtle" style={{ animationDelay: "0.2s" }}>
                    <div className="h-4 w-4 rounded-full bg-accent animate-pulse" style={{ animationDelay: "0.4s" }} />
                  </div>
                  <div className="absolute bottom-1/4 left-1/3 h-6 w-6 rounded-full border border-primary/30 flex items-center justify-center animate-bounce-subtle" style={{ animationDelay: "0.5s" }}>
                    <div className="h-2 w-2 rounded-full bg-primary/50 animate-pulse" style={{ animationDelay: "0.8s" }} />
                  </div>
                  {/* Subtle connection lines */}
                  <svg className="absolute inset-0 w-full h-full opacity-30" preserveAspectRatio="none">
                    <line x1="25%" y1="35%" x2="50%" y2="50%" stroke="var(--primary)" strokeWidth="1" strokeDasharray="4 4" className="animate-[dash_2s_linear_infinite]" />
                    <line x1="80%" y1="40%" x2="50%" y2="50%" stroke="var(--accent)" strokeWidth="1" strokeDasharray="4 4" className="animate-[dash_3s_linear_infinite]" />
                  </svg>
                  
                  <div className="z-10 flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-accent shadow-lg shadow-primary/20 animate-float group-hover:scale-110 transition-transform duration-500">
                    <Layers className="h-7 w-7 text-white" />
                  </div>
                </div>
              </div>

              {/* Configure */}
              <div className="group relative overflow-hidden rounded-3xl border border-border bg-card p-6 flex flex-col transition-all duration-500 hover:border-primary/30 hover:shadow-xl card-shine">
                <div className="absolute inset-0 bg-gradient-to-br from-accent/10 to-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute -top-10 -right-10 w-32 h-32 rounded-full bg-accent/5 group-hover:bg-accent/10 group-hover:scale-150 transition-all duration-700" />
                
                <div className="relative z-10 flex items-center justify-between">
                  <h3 className="text-xl font-bold group-hover:text-primary transition-colors">Configure</h3>
                  <span className="text-sm font-bold text-primary/30 group-hover:text-primary transition-colors">02</span>
                </div>
                
                <div className="relative flex-1 min-h-[160px] mt-2 flex items-center justify-center">
                  <div className="absolute inset-0 m-auto h-28 w-28 rounded-full border border-dashed border-primary/30 animate-spin-slow group-hover:border-primary/60 transition-colors duration-500" />
                  <div className="absolute inset-0 m-auto h-20 w-20 rounded-full border border-dotted border-accent/40 animate-spin-slow group-hover:border-accent/80 transition-colors duration-500" style={{ animationDirection: "reverse", animationDuration: "10s" }} />
                  
                  <div className="z-10 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-accent to-primary shadow-lg shadow-accent/20 animate-scale-pulse group-hover:scale-110 transition-transform duration-500">
                    <Lock className="h-7 w-7 text-white" />
                  </div>
                </div>
              </div>

              {/* Automate */}
              <div className="group relative overflow-hidden rounded-3xl border border-border bg-card p-6 flex flex-col transition-all duration-500 hover:border-primary/30 hover:shadow-xl card-shine">
                <div className="absolute inset-0 bg-gradient-to-br from-chart-2/10 to-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute -top-10 -right-10 w-32 h-32 rounded-full bg-chart-2/5 group-hover:bg-chart-2/10 group-hover:scale-150 transition-all duration-700" />
                
                <div className="relative z-10 flex items-center justify-between">
                  <h3 className="text-xl font-bold group-hover:text-primary transition-colors">Automate</h3>
                  <span className="text-sm font-bold text-primary/30 group-hover:text-primary transition-colors">03</span>
                </div>
                
                <div className="relative flex-1 min-h-[160px] mt-2 flex items-center justify-center">
                  <div className="absolute inset-0 m-auto h-24 w-24 rounded-full bg-primary/5 animate-ping group-hover:bg-primary/10 transition-colors" style={{ animationDuration: "3s" }} />
                  <div className="absolute inset-0 m-auto h-28 w-28 rounded-full border border-primary/20 animate-[ripple_3s_cubic-bezier(0,0,0.2,1)_infinite] group-hover:border-primary/40 transition-colors" />
                  
                  {/* Orbiting dot */}
                  <div className="absolute inset-0 m-auto h-28 w-28 animate-spin-slow" style={{ animationDuration: "4s" }}>
                    <div className="absolute top-0 left-1/2 w-3 h-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-chart-2 shadow-[0_0_10px_var(--chart-2)]" />
                  </div>
                  
                  <div className="z-10 flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-tr from-chart-2 to-primary shadow-lg shadow-chart-2/30 animate-float group-hover:scale-110 transition-transform duration-500">
                    <Clock3 className="h-7 w-7 text-white" />
                  </div>
                </div>
              </div>

              {/* Scale */}
              <div className="group relative overflow-hidden rounded-3xl border border-border bg-card p-6 flex flex-col transition-all duration-500 hover:border-primary/30 hover:shadow-xl card-shine">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-chart-3/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute -top-10 -right-10 w-32 h-32 rounded-full bg-chart-3/5 group-hover:bg-chart-3/10 group-hover:scale-150 transition-all duration-700" />
                
                <div className="relative z-10 flex items-center justify-between">
                  <h3 className="text-xl font-bold group-hover:text-primary transition-colors">Scale</h3>
                  <span className="text-sm font-bold text-primary/30 group-hover:text-primary transition-colors">04</span>
                </div>
                
                <div className="relative flex-1 min-h-[160px] mt-2 flex items-center justify-center gap-4">
                  <div className="w-8 rounded-t-lg bg-primary/20 group-hover:bg-primary/40 transition-colors animate-pulse" style={{ height: "40%", animationDuration: "2s" }} />
                  <div className="w-8 rounded-t-lg bg-accent/30 group-hover:bg-accent/50 transition-colors animate-pulse" style={{ height: "65%", animationDuration: "2s", animationDelay: "0.2s" }} />
                  <div className="relative w-8 rounded-t-lg bg-primary group-hover:bg-primary/90 transition-colors animate-pulse" style={{ height: "90%", animationDuration: "2s", animationDelay: "0.4s" }}>
                    <div className="absolute -top-6 -left-6 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-chart-3 text-white shadow-lg shadow-chart-3/30 animate-bounce-subtle group-hover:scale-110 transition-transform duration-500">
                      <TrendingUp className="h-5 w-5" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Dynamic Visual Card - Spans 2 rows to complete the grid */}
              <div className="group relative overflow-hidden rounded-3xl border border-border bg-card p-8 lg:row-span-2 flex flex-col justify-center items-center text-center transition-all duration-500 hover:border-primary/30 hover:shadow-2xl card-shine">
                <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-accent/5 opacity-50 transition-opacity duration-500 group-hover:opacity-100" />
                <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-primary/10 blur-3xl animate-pulse-glow" />
                <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-accent/10 blur-3xl animate-pulse-glow" style={{ animationDelay: "1s" }} />

                <div className="relative flex min-h-[220px] w-full flex-col items-center justify-center">
                  <div className="relative flex h-36 w-36 items-center justify-center">
                    {/* Ripples */}
                    <div className="absolute inset-0 rounded-full border-[1.5px] border-primary/40 animate-[ripple_3s_cubic-bezier(0,0,0.2,1)_infinite]" />
                    <div className="absolute inset-0 rounded-full border-[1.5px] border-primary/40 animate-[ripple_3s_cubic-bezier(0,0,0.2,1)_infinite]" style={{ animationDelay: "1s" }} />
                    <div className="absolute inset-0 rounded-full border-[1.5px] border-primary/40 animate-[ripple_3s_cubic-bezier(0,0,0.2,1)_infinite]" style={{ animationDelay: "2s" }} />

                    {/* Core */}
                    <div className="relative z-10 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-accent shadow-lg shadow-primary/25 animate-float border border-white/10">
                      <Zap className="h-7 w-7 text-white animate-scale-pulse" />
                    </div>

                    {/* Orbiting Elements */}
                    <div className="absolute inset-0 animate-spin-slow">
                      <div className="absolute -top-3 left-1/2 flex h-10 w-10 -translate-x-1/2 items-center justify-center rounded-full border border-border bg-card shadow-md hover:scale-110 transition-transform">
                        <Lock className="h-4 w-4 text-primary" />
                      </div>
                    </div>
                    <div className="absolute inset-0 animate-spin-slow" style={{ animationDirection: "reverse", animationDuration: "12s" }}>
                      <div className="absolute bottom-1/4 -right-4 flex h-8 w-8 items-center justify-center rounded-full border border-border bg-card shadow-md hover:scale-110 transition-transform">
                        <Globe2 className="h-3 w-3 text-accent" />
                      </div>
                    </div>
                    <div className="absolute inset-0 animate-spin-slow" style={{ animationDuration: "15s" }}>
                      <div className="absolute top-1/4 -left-4 flex h-6 w-6 items-center justify-center rounded-full border border-border bg-card shadow-md hover:scale-110 transition-transform">
                        <Sparkles className="h-3 w-3 text-primary" />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="relative mt-8 pt-4 text-center">
                  <h3 className="text-xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Live telemetry</h3>
                  <p className="mt-2 text-sm text-muted-foreground font-medium">Real-time sync. Zero delays.</p>
                </div>
              </div>

              {/* Testimonials card - spans 2 columns */}
              <div className="group relative overflow-hidden rounded-3xl border border-border bg-card p-8 md:col-span-2 transition-all duration-500 hover:border-primary/30 hover:shadow-2xl card-shine">
                <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="relative">
                  <Badge variant="outline" className="mb-4 transition-colors group-hover:border-primary group-hover:text-primary">Testimonials</Badge>
                  <h3 className="text-xl font-semibold">Signals from finance leaders</h3>
                  
                  <div className="mt-6 grid gap-4 sm:grid-cols-3">
                    {[
                      { stat: "70%", label: "faster reconciliation", quote: "Zorvyn turned day-long operations into real-time decisions.", role: "CFO, Series B Fintech" },
                      { stat: "90%", label: "less manual work", quote: "Compliance work is far cleaner, audit prep no longer absorbs the team.", role: "Head of Finance" },
                      { stat: "99.99%", label: "platform reliability", quote: "Built for enterprise scale without adding day-to-day complexity.", role: "VP Engineering" },
                    ].map((item, i) => (
                      <div
                        key={item.stat}
                        className="group/testimonial rounded-2xl border border-border bg-background/50 p-5 transition-all duration-300 hover:border-primary/30 hover:bg-primary/5 hover:-translate-y-1 hover:shadow-lg"
                      >
                        <p className="text-3xl font-bold bg-gradient-to-r from-primary to-chart-2 bg-clip-text text-transparent animate-gradient">
                          <AnimatedCounter value={item.stat} />
                        </p>
                        <p className="text-xs text-muted-foreground mt-1">{item.label}</p>
                        <p className="mt-4 text-sm text-muted-foreground italic">&ldquo;{item.quote}&rdquo;</p>
                        <p className="mt-3 text-xs font-semibold text-primary">{item.role}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Capabilities Section */}
        <section id="solutions" className="border-y border-border/50 bg-muted/30 py-20 sm:py-28 relative overflow-hidden">
          {/* Background decoration */}
          <div className="absolute inset-0">
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
            <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
          </div>

          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <Badge variant="secondary" className="mb-4">Capabilities</Badge>
              <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                Why teams choose Zorvyn
              </h2>
              <p className="mt-4 text-muted-foreground">
                Enterprise-grade security, real-time analytics, and compliance-first design.
              </p>
            </div>

            <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { icon: ShieldCheck, title: "Enterprise security", desc: "Controlled access, resilient infrastructure, and strong operational guardrails." },
                { icon: BarChart3, title: "Real-time analytics", desc: "Live visibility into cash movement, trends, and execution risk." },
                { icon: FileCheck2, title: "Compliance-first", desc: "Build reporting around auditability from day one." },
                { icon: Zap, title: "Low-friction automation", desc: "Automate reconciliation so teams can focus on decisions." },
              ].map((item, i) => (
                <div
                  key={item.title}
                  className="group rounded-2xl border border-border bg-card p-6 transition-all duration-500 hover:bg-primary/5 hover:border-primary/30 hover:-translate-y-2 hover:shadow-xl hover:shadow-primary/10 card-shine"
                >
                  <div className="relative">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-all duration-500 group-hover:bg-primary group-hover:text-primary-foreground group-hover:scale-110 group-hover:rotate-3 group-hover:shadow-lg group-hover:shadow-primary/30 animate-float" style={{ animationDelay: `${i * 200}ms` }}>
                      <item.icon className="h-7 w-7" />
                    </div>
                    {/* Ripple effect on hover */}
                    <div className="absolute top-0 left-0 w-14 h-14 rounded-2xl border-2 border-primary opacity-0 group-hover:opacity-100 group-hover:scale-150 transition-all duration-700" />
                  </div>
                  <h3 className="mt-5 text-lg font-semibold group-hover:text-primary transition-colors">{item.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto grid max-w-5xl gap-12 lg:grid-cols-2 lg:items-center">
              <div>
                <Badge variant="secondary" className="mb-4">About Zorvyn</Badge>
                <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                  Financial infrastructure that removes operational friction
                </h2>
                <p className="mt-6 text-muted-foreground">
                  Zorvyn helps startups and SMEs build secure, compliant, and intelligent 
                  financial systems with more visibility and fewer inefficiencies.
                </p>
                
                <div className="mt-8 space-y-4">
                  {[
                    "AI-enabled operational workflows",
                    "Unified budgeting and payments visibility",
                    "Real-time transaction monitoring",
                    "Compliance-aware finance architecture",
                  ].map((item, i) => (
                    <div key={item} className="group flex items-center gap-3 p-2 rounded-lg transition-colors hover:bg-primary/5">
                      <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-primary transition-all duration-300 group-hover:bg-primary group-hover:text-primary-foreground group-hover:scale-110">
                        <CheckCircle2 className="h-4 w-4" />
                      </div>
                      <span className="text-sm group-hover:text-primary transition-colors">{item}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-8">
                  <Button size="lg" className="gap-2 group" asChild>
                    <Link href="/dashboard">
                      Explore dashboard
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </Button>
                </div>
              </div>

              <div className="rounded-3xl border border-border bg-card p-6 transition-all duration-500 hover:shadow-xl hover:border-primary/20">
                <h3 className="text-lg font-semibold">Operational snapshot</h3>
                <p className="mt-1 text-sm text-muted-foreground">Key platform capabilities at a glance.</p>
                
                <div className="mt-6 space-y-4">
                  {[
                    { label: "Custom architecture", value: "Budgeting, payments, forecasting" },
                    { label: "Control model", value: "Secure and compliance-aware by design" },
                    { label: "Core promise", value: "Clear visibility into financial activity" },
                    { label: "Primary audience", value: "Startups, SMEs, and growth operators" },
                  ].map((item, i) => (
                    <div key={item.label} className="group rounded-xl border border-border bg-background/50 p-4 transition-all duration-300 hover:border-primary/30 hover:bg-primary/5">
                      <p className="text-xs uppercase tracking-wider text-muted-foreground group-hover:text-primary transition-colors">{item.label}</p>
                      <p className="mt-1 font-medium">{item.value}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="border-t border-border/50 bg-gradient-to-b from-muted/20 to-background py-20 sm:py-28 relative overflow-hidden">
          {/* Animated background */}
          <div className="absolute inset-0">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl animate-scale-pulse" />
          </div>

          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                Ready to transform your financial operations?
              </h2>
              <p className="mt-4 text-muted-foreground">
                Join 600+ companies already using Zorvyn to power their financial infrastructure.
              </p>
              <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <Button size="lg" className="gap-2 group px-8" asChild>
                  <Link href="/dashboard">
                    Open dashboard
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" className="hover:border-primary hover:bg-primary/5 transition-all" asChild>
                  <a href="https://zorvyn.io/" target="_blank" rel="noreferrer">
                    Visit zorvyn.io
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border/50 bg-background">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
            <div className="flex items-center group overflow-hidden">
              <img 
                src="/logo.png" 
                alt="Zorvyn Fintech" 
                className="h-10 w-auto object-contain transition-transform duration-300 group-hover:scale-105" 
              />
            </div>
            
            <div className="flex items-center gap-6 text-sm text-muted-foreground">
              <a href="#features" className="transition-colors hover:text-primary">Features</a>
              <a href="#solutions" className="transition-colors hover:text-primary">Solutions</a>
              <a href="#about" className="transition-colors hover:text-primary">About</a>
              <Link href="/dashboard" className="transition-colors hover:text-primary">Dashboard</Link>
            </div>
          </div>
          
          <div className="mt-8 border-t border-border/50 pt-6 text-center text-sm text-muted-foreground">
            <p>&copy; 2026 Zorvyn. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* Add CSS for underline animation */}
      <style jsx>{`
        @keyframes dash {
          to {
            stroke-dashoffset: 0;
          }
        }
      `}</style>
    </div>
  );
}
