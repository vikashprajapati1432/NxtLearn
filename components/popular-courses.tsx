"use client"

import { Button } from "@/components/ui/button"
import { Code2, Database, Brain, BarChart3, TrendingUp, Megaphone } from "lucide-react"
import { useEffect, useRef } from "react"

const courses = [
  {
    icon: Code2,
    title: "Python Programming",
    category: "Programming & Technology",
    description: "Learn one of the world's most popular programming languages from basics to advanced",
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: Database,
    title: "Data Science & ML",
    category: "Programming & Technology",
    description: "Master data-driven decision-making with hands-on projects and real ML models",
    color: "from-purple-500 to-pink-500",
  },
  {
    icon: Brain,
    title: "Artificial Intelligence",
    category: "Programming & Technology",
    description: "Explore how AI is changing the world with neural networks and automation",
    color: "from-orange-500 to-red-500",
  },
  {
    icon: BarChart3,
    title: "Advanced Excel",
    category: "Business & Analytics",
    description: "Go beyond basic spreadsheets with formulas, dashboards, and corporate tools",
    color: "from-green-500 to-emerald-500",
  },
  {
    icon: TrendingUp,
    title: "Power BI & Tableau",
    category: "Business & Analytics",
    description: "Transform raw data into powerful insights with interactive dashboards",
    color: "from-yellow-500 to-orange-500",
  },
  {
    icon: Megaphone,
    title: "Digital Marketing",
    category: "Business & Analytics",
    description: "Build your online brand with SEO, social media, and content marketing",
    color: "from-indigo-500 to-purple-500",
  },
]

export function PopularCourses() {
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
    <section id="courses" className="py-20 md:py-32 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-20 right-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl -z-10" />

      <div ref={containerRef} className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="animate-on-scroll opacity-0 text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-balance">
            {"Our Most "}
            <span className="text-primary">{"Popular Courses"}</span>
          </h2>
          <p className="animate-on-scroll opacity-0 delay-100 text-lg text-muted-foreground text-pretty">
            {"Choose from our industry-focused programs designed to help you gain real skills"}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {courses.map((course, index) => {
            const Icon = course.icon
            return (
              <div
                key={index}
                className={`animate-on-scroll opacity-0 delay-${((index % 3) + 1) * 100} group relative overflow-hidden rounded-2xl bg-card border border-border hover:border-primary/50 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/20 hover:-translate-y-2`}
              >
                {/* Gradient background on hover */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${course.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}
                />

                <div className="relative p-8">
                  {/* Icon */}
                  <div
                    className={`inline-flex w-16 h-16 rounded-2xl bg-gradient-to-br ${course.color} items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}
                  >
                    <Icon className="w-8 h-8 text-white" />
                  </div>

                  {/* Category Badge */}
                  <div className="inline-block px-3 py-1 rounded-full bg-muted text-muted-foreground text-xs font-medium mb-4">
                    {course.category}
                  </div>

                  {/* Content */}
                  <h3 className="text-2xl font-bold mb-3 text-foreground group-hover:text-primary transition-colors">
                    {course.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed mb-6">{course.description}</p>

                  {/* CTA */}
                  <Button
                    variant="outline"
                    className="w-full group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary transition-all bg-transparent"
                  >
                    {"Learn More"}
                  </Button>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
