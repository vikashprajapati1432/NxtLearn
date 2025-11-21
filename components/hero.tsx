"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Sparkles, GraduationCap, TrendingUp } from "lucide-react"
import { useEffect, useRef } from "react"

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-slide-up")
          }
        })
      },
      { threshold: 0.1 },
    )

    const elements = containerRef.current?.querySelectorAll(".animate-on-scroll")
    elements?.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  return (
    <section id="home" className="relative pt-32 pb-20 md:pt-40 md:pb-32 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-accent/20 rounded-full blur-3xl animate-pulse-glow" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/20 rounded-full blur-3xl animate-pulse-glow delay-300" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/10 rounded-full blur-3xl" />
      </div>

      <div ref={containerRef} className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto text-center space-y-8">
          {/* Badge */}
          <div className="animate-on-scroll opacity-0 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20 text-accent text-sm font-medium">
            <Sparkles className="w-4 h-4" />
            <span>{"Learn from Industry Experts"}</span>
          </div>

          {/* Main Heading */}
          <h1 className="animate-on-scroll opacity-0 delay-100 text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight text-balance">
            {"Welcome to "}
            <span className="relative inline-block">
              <span className="relative z-10 bg-clip-text text-transparent bg-gradient-to-r from-primary via-secondary to-accent">
                NxtLearn
              </span>
              <span className="absolute inset-0 bg-gradient-to-r from-primary via-secondary to-accent blur-2xl opacity-30" />
            </span>
          </h1>

          {/* Subheading */}
          <p className="animate-on-scroll opacity-0 delay-200 text-2xl md:text-3xl font-semibold text-foreground/90">
            {"Learn. Grow. Succeed."}
          </p>

          {/* Description */}
          <p className="animate-on-scroll opacity-0 delay-300 text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto text-pretty leading-relaxed">
            {
              "At NxtLearn, we believe that education should be for everyone — whether you're a student, graduate, or working professional. We provide industry-focused online and hybrid courses that help you gain real skills and build a strong career."
            }
          </p>

          {/* CTA Buttons */}
          <div className="animate-on-scroll opacity-0 delay-400 flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Button size="lg" className="text-base px-8 py-6 group">
              {"Start Learning Today"}
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button size="lg" variant="outline" className="text-base px-8 py-6 bg-transparent">
              {"Explore Courses"}
            </Button>
          </div>

          {/* Stats */}
          <div className="animate-on-scroll opacity-0 delay-500 grid grid-cols-1 sm:grid-cols-3 gap-8 pt-12 max-w-3xl mx-auto">
            <div className="group p-6 rounded-2xl bg-card border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10">
              <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 text-primary mx-auto mb-3 group-hover:scale-110 transition-transform">
                <GraduationCap className="w-6 h-6" />
              </div>
              <div className="text-3xl font-bold text-foreground">{"1000+"}</div>
              <div className="text-sm text-muted-foreground mt-1">{"Students Trained"}</div>
            </div>

            <div className="group p-6 rounded-2xl bg-card border border-border hover:border-secondary/50 transition-all duration-300 hover:shadow-lg hover:shadow-secondary/10">
              <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-secondary/10 text-secondary mx-auto mb-3 group-hover:scale-110 transition-transform">
                <TrendingUp className="w-6 h-6" />
              </div>
              <div className="text-3xl font-bold text-foreground">{"15+"}</div>
              <div className="text-sm text-muted-foreground mt-1">{"Expert Courses"}</div>
            </div>

            <div className="group p-6 rounded-2xl bg-card border border-border hover:border-accent/50 transition-all duration-300 hover:shadow-lg hover:shadow-accent/10">
              <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-accent/10 text-accent mx-auto mb-3 group-hover:scale-110 transition-transform">
                <Sparkles className="w-6 h-6" />
              </div>
              <div className="text-3xl font-bold text-foreground">{"100%"}</div>
              <div className="text-sm text-muted-foreground mt-1">{"Career Support"}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
